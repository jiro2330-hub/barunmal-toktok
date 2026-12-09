# -*- coding: utf-8 -*-
"""
바른말 톡톡 — 정답·오답 사전 대조 검사기

하는 일
  questions.js 의 모든 문제에서 선택지(정답·오답)를 표준국어대사전 Open API 로 찾아보고,
  사람이 다시 봐야 할 문제를 골라 verify_report.txt 로 정리합니다.

판정 기준
  [위험] 정답이 사전에 '→ ○○' (잘못된 말) 로만 올라 있음      → 문제를 고쳐야 할 가능성이 큼
  [확인] 오답이 사전에 표준 표제어로 올라 있음                  → 동음이의어일 수도 있으니 뜻을 직접 확인
  [통과] 정답은 표준어, 오답은 '→ 정답' 형태로 사전에 있음      → 사전이 문제를 뒷받침함
  [모름] 활용형('들렀다' 등)이라 사전 표제어로 찾을 수 없음     → 검사 대상 아님

사용법
  1) 이 파일을 questions.js, api_key.txt 와 같은 폴더에 둡니다.
  2) '정답검사_실행.bat' 을 더블클릭하거나, 명령창에서  python verify_answers.py
  3) 결과: verify_report.txt  (조회 결과는 stdict_cache.json 에 저장되어 다시 실행하면 빠름)

  - 파이썬 3 기본 기능만 사용합니다. 하루 호출 한도(5만 건) 안에서 약 2천 건 정도 씁니다.
  - 인증키는 화면이나 보고서에 출력하지 않습니다.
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
Q_PATH = os.path.join(BASE, "questions.js")
CACHE_PATH = os.path.join(BASE, "stdict_cache.json")
REPORT_PATH = os.path.join(BASE, "verify_report.txt")
DELAY = 0.2


def read_key():
    p = os.path.join(BASE, "api_key.txt")
    if not os.path.exists(p):
        print("[오류] api_key.txt 파일이 같은 폴더에 없습니다.")
        sys.exit(1)
    with open(p, encoding="utf-8-sig") as f:
        return f.read().strip()


def load_questions():
    """questions.js 에서 id·text·options·answer 를 뽑아냄 (두 가지 작성 형식 모두 지원)."""
    src = open(Q_PATH, encoding="utf-8").read()
    start = src.index("window.QUESTIONS")
    end = src.index("/** 학습 포인트 이름")
    body = src[start:end]
    qs = []
    for m in re.finditer(r"""["']?id["']?\s*:\s*["']([^"']+)["']""", body):
        chunk = body[m.start(): m.start() + 3000]
        nxt = re.search(r"""\n\s*\{""", chunk[10:])
        if nxt:
            chunk = chunk[: nxt.start() + 10]
        om = re.search(r"""["']?options["']?\s*:\s*\[([^\]]*)\]""", chunk)
        am = re.search(r"""["']?answer["']?\s*:\s*["']([^"']+)["']""", chunk)
        tm = re.search(r"""["']?text["']?\s*:\s*["']([^"']*)["']""", chunk)
        pm = re.search(r"""["']?point["']?\s*:\s*["']([^"']+)["']""", chunk)
        if not (om and am):
            continue
        opts = re.findall(r"""["']([^"']+)["']""", om.group(1))
        qs.append({"id": m.group(1), "point": pm.group(1) if pm else "",
                   "text": tm.group(1) if tm else "", "options": opts, "answer": am.group(1)})
    return qs


cache = {}
calls = 0


def lookup(key, word):
    """표제어 정확히 일치 검색. 결과: [(표제어, 뜻풀이 첫 줄)] 목록. 없으면 []."""
    global calls
    if word in cache:
        return cache[word]
    q = {"key": key, "req_type": "json", "q": word, "advanced": "y",
         "target": 1, "method": "exact", "num": 20}
    url = API + "?" + urllib.parse.urlencode(q)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 barunmal-toktok"})
    text = None
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                text = r.read().decode("utf-8", errors="replace")
            calls += 1
            time.sleep(DELAY)
            break
        except Exception as e:
            print(f"  '{word}' 조회 실패({attempt + 1}/3): {e}")
            time.sleep(2)
    out = []
    if text and text.strip():
        try:
            items = json.loads(text).get("channel", {}).get("item", [])
            if isinstance(items, dict):
                items = [items]
            for it in items:
                s = it.get("sense", [])
                s = s if isinstance(s, list) else [s]
                d = (s[0].get("definition", "") if s else "").strip()
                out.append([it.get("word", ""), d])
        except json.JSONDecodeError:
            pass
    cache[word] = out
    return out


def forms(s):
    """조회할 형태: 띄어쓰기 없앤 전체, 낱말 하나씩."""
    c = [s.replace(" ", "")] + s.split()
    seen, res = set(), []
    for w in c:
        w = w.strip(".,?!")
        if len(w) >= 2 and w not in seen:
            seen.add(w)
            res.append(w)
    return res


def classify(entries):
    """사전 결과를 '표준', '잘못(→)', '없음' 으로 나눔."""
    if not entries:
        return "없음", []
    std = [e for e in entries if not e[1].startswith("→")]
    wrong = [e for e in entries if e[1].startswith("→")]
    if std:
        return "표준", std
    return "잘못", wrong


def main():
    global cache
    key = read_key()
    if os.path.exists(CACHE_PATH):
        cache = json.load(open(CACHE_PATH, encoding="utf-8"))
    qs = load_questions()
    print(f"문제 {len(qs)}개를 검사합니다. (처음 실행은 몇 분 걸립니다)")
    danger, check, ok, unknown = [], [], [], []
    for i, q in enumerate(qs, 1):
        if i % 50 == 0:
            print(f"  {i}/{len(qs)} ... (조회 {calls}건)")
            json.dump(cache, open(CACHE_PATH, "w", encoding="utf-8"), ensure_ascii=False)
        a = q["answer"]
        a_res = [(w, *classify(lookup(key, w))) for w in forms(a)]
        a_whole = a_res[0] if a_res else None
        line = f"{q['id']} [{q['point']}] {q['text'].replace('{}', '( ' + ' / '.join(q['options']) + ' )')}  → 정답: {a}"
        flagged = False
        if a_whole and a_whole[1] == "잘못":
            danger.append(line + f"\n      사전: '{a_whole[0]}' = {a_whole[2][0][1]}")
            flagged = True
        for o in q["options"]:
            if o == a:
                continue
            o_res = [(w, *classify(lookup(key, w))) for w in forms(o)]
            whole = o_res[0] if o_res else None
            if whole and whole[1] == "표준" and whole[0] not in forms(a):
                check.append(line + f"\n      오답 '{whole[0]}' 이 표준 표제어로 있음: {whole[2][0][1][:60]}")
                flagged = True
            elif whole and whole[1] == "잘못":
                ok.append(q["id"])
                flagged = True
        if not flagged:
            unknown.append(q["id"])
    json.dump(cache, open(CACHE_PATH, "w", encoding="utf-8"), ensure_ascii=False)

    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        f.write("바른말 톡톡 — 정답·오답 사전 대조 결과\n")
        f.write(f"검사 {len(qs)}문제 / 사전 조회 {calls}건(나머지는 저장된 결과 사용)\n")
        f.write("출처: 국립국어원 표준국어대사전 (CC BY-SA 2.0 KR)\n\n")
        f.write(f"[위험] 정답이 사전에 '잘못된 말'로 올라 있음: {len(danger)}개\n")
        for d in danger:
            f.write("  " + d + "\n")
        f.write(f"\n[확인] 오답이 사전에 표준 표제어로 있음(동음이의어일 수 있음): {len(check)}개\n")
        for c in check:
            f.write("  " + c + "\n")
        f.write(f"\n[통과] 오답이 사전에 '→ 정답' 형태로 있어 문제가 뒷받침됨: {len(ok)}개\n")
        f.write(f"\n[모름] 활용형·띄어쓰기 문제라 표제어로 확인할 수 없음: {len(unknown)}개\n")
    print(f"\n끝. 위험 {len(danger)} / 확인 {len(check)} / 통과 {len(ok)} / 모름 {len(unknown)}")
    print(f"결과 파일: {REPORT_PATH}")


if __name__ == "__main__":
    try:
        main()
    finally:
        if os.name == "nt":
            input("\n엔터를 누르면 창이 닫힙니다...")
