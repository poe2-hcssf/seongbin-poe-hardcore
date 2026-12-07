# 성빈 PoE 하드코어 — 빌드 상세 페이지

Apple 제품 상세 페이지처럼 만든 빌드 소개 페이지입니다. 영상 녹화용 **자동 스크롤**이 들어 있습니다.

## 쓰는 법
- 내용 교체: `js/data.js` 만 고치면 됩니다(현재는 전부 예시).
- 이미지: `assets/` 아래에 넣고 `data.js`의 `image`에 경로를 적습니다.
- 로컬 실행: `python3 -m http.server <빈 포트>` 후 브라우저로 열기.

## 섹션 패턴 (js/data.js의 type)
일반: `hero` `marquee`(두 줄 키워드가 반대로 흐름) `statband`(숫자 카운트업) `bars`(막대 차오름) `cards`(4방향 등장) `bento`(크기 다른 타일) `text` `specs` `ending`
고정(화면에 붙잡고 스크롤로 연출): `steps` `feature`(왼쪽 목록+오른쪽 화면) `timeline`(선이 그려짐) `wordlight`(단어가 하나씩 켜짐) `hscroll`(세로→가로 이동) `zoomhero`(작은 상자가 전체로 확대) `compare`(닦아 내는 전후 비교)
섹션마다 `accent`(blue/green/orange/red/purple/pink)로 강조색이 바뀝니다. 자세한 필드는 data.js 맨 위 주석.

## 녹화
| 주소 매개변수 | 뜻 |
|---|---|
| `?autoplay=1` | 3초 카운트다운 뒤 자동 시작 |
| `?mode=chapters` / `continuous` | 챕터별 멈춤 / 연속 스크롤 |
| `?speed=1` | 속도 배율(0.25~3) |
| `?rec=1` | 컨트롤 숨김 |

단축키: `Space` 재생/정지 · `↑↓` 속도 · `R` 처음으로 · `H` 컨트롤 숨김. 직접 휠을 굴리면 자동 스크롤이 멈춥니다.
섹션마다 `dwell`(머무는 초)을 `data.js`에서 정합니다.

비공식 팬 콘텐츠. Path of Exile은 Grinding Gear Games의 상표입니다.
