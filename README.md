# 성빈 PoE 하드코어 — 빌드 상세 페이지

Apple 제품 상세 페이지처럼 만든 빌드 소개 페이지입니다. 영상 녹화용 **자동 스크롤**이 들어 있습니다.

## 구조 (유튜브처럼)
- **홈(`index.html`)**: 썸네일 + 제목 격자, 검색, 분류 칩. 영상을 클릭하면 `videos/<슬러그>/` 로 이동합니다. 목록은 `js/videos.js`.
- **영상 페이지(`videos/<슬러그>/`)**: 영상 한 편의 빌드 상세 페이지. 내용은 그 폴더의 `data.js`, 이미지는 그 폴더의 `assets/`.
- 새 영상: `python3 tools/new_video.py <슬러그> "<제목>" --tags 듀얼리스트,캠페인` → 예시 페이지를 복사하고 목록에 한 줄을 추가합니다. 썸네일은 `videos.js`의 `thumb`에 경로를 적으면 되고, 비워 두면 제목으로 자동 생성됩니다. `status: "draft"` 는 "준비 중" 표시.

## 디자인 시스템
`design-system/`(상단 메뉴 "디자인 시스템")에 색·글꼴·모서리·간격·모션 토큰, 컴포넌트, 섹션 패턴 17종, 사용 규칙, 변경 기록이 있습니다.
- 값은 `css/tokens.css` 한 곳에서만 바꿉니다. 컴포넌트 마크업은 `js/components.js`를 영상 페이지와 이 페이지가 같이 씁니다.
- 새 컴포넌트·패턴이 필요하면 먼저 이 페이지에 추가하고, 예시 영상 페이지에서 확인한 뒤, 변경 기록(`js/ds.js`의 `LOG`)에 한 줄 적습니다.

## 영상 페이지
- `videos/duelist-campaign-skill-combo/` — 듀얼리스트 캠페인 스킬 콤보(12-07 업로드 영상): 대본·챕터·93% 계산을 섹션으로 옮겼습니다. 스킬창 캡처는 그 폴더의 `assets/`.
- `videos/example-build/` — 연출 패턴 예시.

## POE2 에셋 라이브러리
T7 에셋 창고의 이미지(스킬·보조·정신력·혈통 젬, 고유 아이템, 장비 베이스, 화폐, 증강물, 보스 카드, 패시브 노드, 지역, 클래스, UI 등)를 WebP로 줄여 `assets/poe2/<분류>/…`에 두었습니다. 목록·검색은 디자인 시스템 페이지의 "에셋" 섹션, 색인은 `assets/poe2/index.json`.
- 다시 가져오기/추가: `python3 tools/import_poe2_assets.py` (이미 있는 파일은 건너뜀)
- 영상·음성·녹화·공식 로고는 가져오지 않습니다. 게임 이미지의 권리는 Grinding Gear Games에 있습니다.

## 쓰는 법
- 내용 교체: 그 영상 폴더의 `data.js` 만 고치면 됩니다(현재는 전부 예시).
- 이미지: 그 영상 폴더의 `assets/` 아래에 넣고 `data.js`의 `image`에 경로를 적습니다.
- 로컬 실행: `python3 -m http.server <빈 포트>` 후 브라우저로 열기.

## PoE 게임 UI 스킨
`css/poe.css`가 게임 UI 이미지(`assets/ui/`: 아이템 제목줄·구분선·패시브 노드 프레임·장비창·장식 프레임)로 PoE2 느낌을 냅니다. 카드·가로 스크롤은 게임 아이템 툴팁 모양(등급색 normal/magic/rare/unique/gem/currency), `equip` 섹션은 장비창 슬롯을 하나씩 밝히며 툴팁을 보여 줍니다.
공식 사이트의 로고·머리글은 쓰지 않았고, 푸터에 비공식 팬 콘텐츠 문구를 둡니다. 게임 UI 이미지의 권리는 Grinding Gear Games에 있습니다.

## 글꼴
영어는 Fontin(게임과 같은 글꼴, `assets/fonts/`), 한글은 Noto Serif KR(구글 폰트). 내 맥에 설치돼 있으면 설치된 글꼴을 먼저 씁니다.

## 섹션 패턴 (js/data.js의 type)
일반: `hero` `marquee`(두 줄 키워드가 반대로 흐름) `statband`(숫자 카운트업) `bars`(막대 차오름) `cards`(4방향 등장) `bento`(크기 다른 타일) `text` `specs` `ending`
고정(화면에 붙잡고 스크롤로 연출): `equip`(장비창) `steps` `feature`(왼쪽 목록+오른쪽 화면) `timeline`(선이 그려짐) `wordlight`(단어가 하나씩 켜짐) `hscroll`(세로→가로 이동) `zoomhero`(작은 상자가 전체로 확대) `compare`(닦아 내는 전후 비교)
섹션마다 `accent`(blue/green/orange/red/purple/pink)로 강조색이 바뀝니다. 자세한 필드는 data.js 맨 위 주석.

## 녹화
| 주소 매개변수 | 뜻 |
|---|---|
(영상 페이지 주소 뒤에 붙입니다: `videos/<슬러그>/?autoplay=1&rec=1`)

| `?autoplay=1` | 3초 카운트다운 뒤 자동 시작 |
| `?mode=chapters` / `continuous` | 챕터별 멈춤 / 연속 스크롤 |
| `?speed=1` | 속도 배율(0.25~3) |
| `?hud=1` | 녹화 컨트롤 표시(기본은 숨김, H 키로도 토글) |
| `?rec=1` | 상단바·진행 막대 숨김 |

상단바: 평소엔 아래로 내리면 위로 올라가고 위로 올리면 내려옵니다. `?rec=1` 또는 `?autoplay=1`이면 처음부터 안 보입니다.

단축키: `Space` 재생/정지 · `↑↓` 속도 · `R` 처음으로 · `H` 컨트롤 숨김. 직접 휠을 굴리면 자동 스크롤이 멈춥니다.
섹션마다 `dwell`(머무는 초)을 `data.js`에서 정합니다.

비공식 팬 콘텐츠. Path of Exile은 Grinding Gear Games의 상표입니다.
