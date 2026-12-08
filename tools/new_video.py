#!/usr/bin/env python3
"""새 영상 페이지를 만든다: python3 tools/new_video.py <슬러그> "<제목>" [--tags 듀얼리스트,캠페인] [--date 2026-12-08]
예시 영상(videos/example-build)을 복사하고 js/videos.js 에 한 줄을 추가한다."""
import argparse, os, re, shutil, datetime, sys
ap = argparse.ArgumentParser(); ap.add_argument("slug"); ap.add_argument("title"); ap.add_argument("--tags", default=""); ap.add_argument("--date", default=datetime.date.today().isoformat())
a = ap.parse_args()
if not re.fullmatch(r"[a-z0-9-]+", a.slug): sys.exit("슬러그는 영문 소문자·숫자·하이픈만 쓸 수 있습니다.")
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src, dst = os.path.join(root, "videos", "example-build"), os.path.join(root, "videos", a.slug)
if os.path.exists(dst): sys.exit(f"이미 있습니다: {dst}")
shutil.copytree(src, dst)
d = os.path.join(dst, "data.js"); s = open(d, encoding="utf-8").read()
s = re.sub(r'title: "[^"]*",', f'title: "{a.title}",', s, count=1); open(d, "w", encoding="utf-8").write(s)
v = os.path.join(root, "js", "videos.js"); t = open(v, encoding="utf-8").read()
tags = ", ".join(f'"{x.strip()}"' for x in a.tags.split(",") if x.strip())
line = f'  {{ slug: "{a.slug}", title: "{a.title}", date: "{a.date}", tags: [{tags}], thumb: "", length: "", desc: "" }},\n'
t = t.replace("window.VIDEOS = [\n", "window.VIDEOS = [\n" + line, 1); open(v, "w", encoding="utf-8").write(t)
print(f"만들었습니다: videos/{a.slug}/  (내용은 videos/{a.slug}/data.js, 썸네일은 videos.js 의 thumb)")
