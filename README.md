# 성빈 PoE 하드코어 — 빌드 한눈에 보기

영상에 나온 빌드를 **레벨 구간별 스킬 순서와 보조 젬** 중심으로 한 페이지에 정리한 사이트입니다.
https://poe2-hcssf.github.io/seongbin-poe-hardcore/

## 구조
- `index.html` — 홈. 빌드 카드 목록(맨 위 `GUIDES` 배열, 최신이 위).
- `guides/<슬러그>/index.html` — 빌드 한 편의 한눈에 보기 페이지. 아이콘은 같은 폴더 `icons/`.

## 새 빌드 올리기
1. 영상 제작 폴더의 생성 도구로 페이지를 만든다: `python3 -I tools/make_viewer_guide.py --pub` (`build-guide-video-site/bgv/`).
2. `guides/<슬러그>/`에 결과를 두고 `index.html`의 `GUIDES`에 한 줄 추가.
3. 커밋·푸시(GitHub Pages가 1~2분 안에 반영).

## 주의
- 비공식 팬 콘텐츠입니다. 게임 이미지와 이름의 저작권은 Grinding Gear Games에 있습니다.
- 이 저장소는 공개입니다. 영상·음성·녹화·큰 에셋 묶음은 올리지 않고, 페이지에 실제로 쓰는 작은 아이콘만 둡니다.
- 2026-12-09 사이트 개편 전의 영상 상세 페이지·디자인 시스템·에셋 라이브러리는 이 저장소의 이전 커밋 기록과 로컬 보관 폴더에 있습니다.
