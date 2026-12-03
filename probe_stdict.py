# -*- coding: utf-8 -*-
"""틀린 표기(몇일, 설겆이 등)가 표준국어대사전 API에서 검색되는지 확인 (호출 약 20회)"""
import json, os, time, urllib.parse, urllib.request

BASE = os.path.dirname(os.path.abspath(__file__))
API = "https://stdict.korean.go.kr/api/search.do"
OUT = os.path.join(BASE, "stdict_raw")
os.makedirs(OUT, exist_ok=True)
key = open(os.path.join(BASE, "api_key.txt"), encoding="utf-8-sig").read().strip()
log = open(os.path.join(BASE, "probe_log.txt"), "w", encoding="utf-8")

def say(m):
    print(m); log.write(m + "\n"); log.flush()

def call(tag, **p):
    q = {"key": key, "req_type": "json", "num": 10}
    q.update(p)
    url = API + "?" + urllib.parse.urlencode(q)
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=20) as r:
            t = r.read().decode("utf-8", errors="replace")
    except Exception as e:
        say(f"{tag}: 호출 실패 {e}"); return
    open(os.path.join(OUT, f"probe2_{tag}.json"), "w", encoding="utf-8").write(t)
    try:
        d = json.loads(t)
        items = d.get("channel", {}).get("item", [])
        if isinstance(items, dict): items = [items]
        out = []
        for it in items:
            s = it.get("sense", [])
            s = s if isinstance(s, list) else [s]
            out.append(f"{it.get('word')} | {s[0].get('definition','')[:40] if s else ''} | {s[0].get('type','') if s else ''}")
        say(f"{tag}: {len(items)}건 " + (" / ".join(out) if out else (t[:150] if 'error' in t else '')))
    except Exception:
        say(f"{tag}: JSON 아님 {t[:150]}")
    time.sleep(0.3)

words = ["몇일", "설겆이", "희안하다", "금새", "역활", "어의없다", "할께", "되요"]
for w in words:
    call(f"basic_{w}", q=w)
for w in ["몇일", "설겆이"]:
    call(f"exact_{w}", q=w, advanced="y", target=1, method="exact")
    call(f"type_all_{w}", q=w, advanced="y", target=1, method="exact", type1="all", type2="all", type3="all")
# 뜻풀이에서 정확한 문구로
call("def_며칠의잘못", q="며칠", advanced="y", target=8, method="include")
call("def_잘못_end", q="의 잘못", advanced="y", target=8, method="include")
say("끝")
log.close()
if os.name == "nt":
    input("\n엔터를 누르면 창이 닫힙니다...")
