# -*- coding: utf-8 -*-
"""
표준국어대사전 '○○의 잘못' 항목 수집기 (바른말 톡톡용)

- 파이썬 3 기본 기능만 사용 (추가 설치 없음)
- 같은 폴더의 api_key.txt 에서 인증키를 읽음
- 결과
    stdict_raw/probe_target_N.json : 검색 대상(target)별 시험 응답 원본 (구조 확인용)
    stdict_pairs.json              : (틀린 표기, 바른 표기, 뜻풀이) 목록
    collect_log.txt                : 진행 기록
- 하루 호출 한도 50,000건. 이 스크립트는 많아야 수천 건만 씀.
- 출처: 국립국어원 표준국어대사전 (CC BY-SA 2.0 KR)
"""
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

BASE = os.path.dirname(os.path.abspath(__file__))
API = "https://stdict.korean.go.kr/api/search.do"
RAW_DIR = os.path.join(BASE, "stdict_raw")
LOG_PATH = os.path.join(BASE, "collect_log.txt")
OUT_PATH = os.path.join(BASE, "stdict_pairs.json")
DELAY = 0.25  # 호출 간격(초)

PAIR_RE = re.compile(r"[‘'\"“]([^’'\"”]+)[’'\"”]\s*의\s*잘못")
# 실제 사전 형식: 틀린 표기의 뜻풀이가 "→ 며칠." 처럼 바른 표기를 가리킴
ARROW_RE = re.compile(r"^\s*→\s*([^.\s][^.]*?)\s*\.?\s*$")

calls = 0
log_f = open(LOG_PATH, "w", encoding="utf-8")


def log(msg):
    print(msg)
    log_f.write(msg + "\n")
    log_f.flush()


def read_key():
    path = os.path.join(BASE, "api_key.txt")
    if not os.path.exists(path):
        log("[오류] api_key.txt 파일이 없습니다.")
        sys.exit(1)
    with open(path, encoding="utf-8-sig") as f:
        return f.read().strip()


def call(key, **params):
    global calls
    q = {"key": key, "req_type": "json"}
    q.update({k: str(v) for k, v in params.items()})
    url = API + "?" + urllib.parse.urlencode(q)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 barunmal-toktok"})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                text = r.read().decode("utf-8", errors="replace")
            calls += 1
            time.sleep(DELAY)
            return text
        except Exception as e:  # 네트워크 일시 오류 재시도
            log(f"  호출 실패({attempt + 1}/3): {e}")
            time.sleep(2)
    return None


def parse_items(text):
    """응답에서 item 목록을 꺼냄. 구조가 다르면 빈 목록."""
    if not text:
        return [], None
    try:
        data = json.loads(text)
    except json.JSONDecodeError:
        if not text.strip():
            return [], None  # 결과가 없으면 빈 응답이 옴
        return [], "JSON 아님: " + text[:200]
    if isinstance(data, dict) and "error" in data:
        return [], "API 오류: " + json.dumps(data["error"], ensure_ascii=False)
    ch = data.get("channel", {}) if isinstance(data, dict) else {}
    items = ch.get("item", [])
    if isinstance(items, dict):
        items = [items]
    return items, None


def senses_of(item):
    s = item.get("sense", [])
    if isinstance(s, dict):
        s = [s]
    return s


def clean_word(w):
    # 표제어의 '-'(형태소 경계), '^'(띄어쓰기 표시) 정리
    return w.replace("-", "").replace("^", " ").strip()


def extract_pairs(items):
    out = []
    for it in items:
        word = clean_word(str(it.get("word", "")))
        for s in senses_of(it):
            d = str(s.get("definition", ""))
            m = ARROW_RE.match(d) or PAIR_RE.search(d)
            if m and word:
                right = clean_word(m.group(1))
                if right and right != word:
                    out.append({
                        "wrong": word,
                        "right": right,
                        "sup_no": it.get("sup_no"),
                        "pos": it.get("pos"),
                        "definition": d,
                    })
    return out


def main():
    key = read_key()
    os.makedirs(RAW_DIR, exist_ok=True)
    log(f"인증키 길이: {len(key)}자")

    # 1) 기본 호출 확인
    text = call(key, q="며칠", num=10)
    items, err = parse_items(text)
    with open(os.path.join(RAW_DIR, "basic_며칠.json"), "w", encoding="utf-8") as f:
        f.write(text or "")
    if err or not items:
        log(f"[오류] 기본 검색 실패: {err or '결과 없음'}")
        log("stdict_raw/basic_며칠.json 파일을 Claude에게 보여 주세요.")
        return
    log(f"기본 검색 성공: '며칠' 결과 {len(items)}건")

    # 2) 뜻풀이(target=8)에서 '→' 로 시작하는 항목 찾기 (probe 결과로 확인한 방식)
    target, query = 8, "→"
    text = call(key, q=query, advanced="y", method="start", target=target, num=100, start=1)
    with open(os.path.join(RAW_DIR, "probe_arrow.json"), "w", encoding="utf-8") as f:
        f.write(text or "")
    items, err = parse_items(text)
    log(f"'→' 검색 시험: 결과 {len(items)}건, 짝 {len(extract_pairs(items))}건" + (f" ({err})" if err else ""))
    method = "start"
    if not extract_pairs(items):
        method = "include"
        text = call(key, q=query, advanced="y", method=method, target=target, num=100, start=1)
        items, err = parse_items(text)
        log(f"'→' 포함 검색 시험: 결과 {len(items)}건, 짝 {len(extract_pairs(items))}건")
        if not extract_pairs(items):
            log("[중단] '→' 검색으로 틀린 표기를 찾지 못했습니다. stdict_raw/probe_arrow.json 을 Claude에게 보여 주세요.")
            return
    log(f"수집 시작 (target={target}, method={method}, q='{query}')")

    # 3) 전체 수집 (start 가 쪽 번호인지 시작 위치인지 몰라 중복으로 판별)
    all_pairs, seen = [], set()
    total_hint = None
    page = 1
    while page <= 1000:
        text = call(key, q=query, advanced="y", method=method, target=target, num=100, start=page)
        items, err = parse_items(text)
        if err:
            log(f"  page {page}: {err}")
            break
        if not items:
            break
        if total_hint is None:
            try:
                total_hint = json.loads(text)["channel"].get("total")
                log(f"  전체 결과 수(API 보고): {total_hint}")
            except Exception:
                pass
        new = 0
        for p in extract_pairs(items):
            k = (p["wrong"], p["sup_no"], p["right"])
            if k not in seen:
                seen.add(k)
                all_pairs.append(p)
                new += 1
        if page % 10 == 0 or new == 0:
            log(f"  page {page}: 누적 {len(all_pairs)}쌍 (이번 +{new})")
        if new == 0 and page > 1:
            # 새 항목이 하나도 없으면 같은 쪽을 반복 받는 것 → 종료
            break
        page += 1

    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump({
            "source": "국립국어원 표준국어대사전 (CC BY-SA 2.0 KR)",
            "collected": time.strftime("%Y-%m-%d %H:%M"),
            "count": len(all_pairs),
            "pairs": all_pairs,
        }, f, ensure_ascii=False, indent=1)
    log(f"완료: {len(all_pairs)}쌍 저장 → stdict_pairs.json (API 호출 {calls}회)")


if __name__ == "__main__":
    try:
        main()
    finally:
        log_f.close()
        if os.name == "nt":
            input("\n엔터를 누르면 창이 닫힙니다...")
