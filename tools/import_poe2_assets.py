#!/usr/bin/env python3
"""T7 에셋 창고(POE2)의 이미지를 WebP로 줄여 assets/poe2/ 로 가져오고 assets/poe2/index.json 을 만든다.
다시 돌려도 안전하다(이미 만든 파일은 건너뜀). 영상·음성·녹화·공식 로고는 가져오지 않는다.

사용: python3 tools/import_poe2_assets.py [--src "/Volumes/T7/에셋 창고/POE2"] [--quality 82] [--jobs 6]
"""
import argparse, json, os, sys, unicodedata
from concurrent.futures import ProcessPoolExecutor
from PIL import Image

# 창고 폴더 → 영어 폴더 (여기 없는 폴더는 가져오지 않음)
CATS = {
    "스킬 젬": "skill-gems", "보조 젬": "support-gems", "정신력 젬": "spirit-gems", "혈통 젬": "lineage-gems",
    "고유 아이템": "uniques", "장비 베이스": "bases", "화폐": "currency", "증강물": "augments",
    "고유 몬스터 카드": "boss-cards", "고유 몬스터": "monsters", "클래스 일러스트": "class-art", "클래스": "classes",
    "전직 패시브": "ascendancy", "패시브 노드": "passives", "지역": "areas", "NPC 얼굴": "npc-faces",
    "퀘스트 보상": "quest-rewards", "퀘스트 아이템": "quest-items", "UI 아이콘": "ui-icons", "UI 프레임": "ui-frames", "경로석": "waystones",
}
EXT = (".png", ".webp", ".jpg", ".jpeg")
MAXSIDE = 1400

def nfc(s): return unicodedata.normalize("NFC", s)

def convert(job):
    src, dst, q = job
    try:
        if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
            with Image.open(dst) as im: return dst, im.size, os.path.getsize(dst), "skip"
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        with Image.open(src) as im:
            im.load()
            if im.mode not in ("RGB", "RGBA"): im = im.convert("RGBA" if "A" in im.mode or im.mode == "P" else "RGB")
            if max(im.size) > MAXSIDE:
                k = MAXSIDE / max(im.size); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
            im.save(dst, "WEBP", quality=q, method=4)
            return dst, im.size, os.path.getsize(dst), "new"
    except Exception as e:
        return dst, None, 0, "ERR " + str(e)[:80]

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default="/Volumes/T7/에셋 창고/POE2"); ap.add_argument("--quality", type=int, default=82); ap.add_argument("--jobs", type=int, default=6)
    a = ap.parse_args()
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out = os.path.join(root, "assets", "poe2")
    jobs = []
    for ko in sorted(os.listdir(a.src)):
        en = CATS.get(nfc(ko))
        p = os.path.join(a.src, ko)
        if not en or not os.path.isdir(p): continue
        for r, ds, fs in os.walk(p):
            ds[:] = [d for d in ds if not d.startswith(("._", "_"))]
            for f in fs:
                if f.startswith("._") or not f.lower().endswith(EXT): continue
                rel = nfc(os.path.relpath(os.path.join(r, f), p))
                jobs.append((os.path.join(r, f), os.path.join(out, en, os.path.splitext(rel)[0] + ".webp"), a.quality, en, rel))
    print("변환 대상", len(jobs), "장", flush=True)
    index, tot, bad = {}, 0, []
    with ProcessPoolExecutor(a.jobs) as ex:
        for i, (res, j) in enumerate(zip(ex.map(convert, [(s, d, q) for s, d, q, _, _ in jobs], chunksize=16), jobs), 1):
            dst, size, nbytes, st = res
            if st.startswith("ERR"): bad.append((j[4], st)); continue
            tot += nbytes
            cat = j[3]
            index.setdefault(cat, []).append([os.path.splitext(j[4])[0], os.path.relpath(dst, out).replace(os.sep, "/"), size[0], size[1]])
            if i % 500 == 0: print(f"{i}/{len(jobs)}  {tot/1e6:.0f} MB", flush=True)
    for c in index: index[c].sort()
    json.dump({"base": "assets/poe2/", "count": sum(len(v) for v in index.values()), "cats": index}, open(os.path.join(out, "index.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(f"완료 {sum(len(v) for v in index.values())}장, {tot/1e6:.0f} MB, 실패 {len(bad)}", flush=True)
    for b in bad[:20]: print("실패:", b)

if __name__ == "__main__":
    main()
