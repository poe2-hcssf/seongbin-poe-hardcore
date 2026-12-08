/*
 * 영상 목록 (홈 화면). 새 영상은 `python3 tools/new_video.py <슬러그> "<제목>"` 으로 추가하면 여기에 한 줄이 생깁니다.
 *  slug    videos/<slug>/ 폴더 이름 (영문 소문자·숫자·하이픈)
 *  title   영상 제목
 *  date    YYYY-MM-DD
 *  tags    분류 칩에 쓰이는 이름들 (클래스, 시즌 등)
 *  thumb   썸네일 이미지 경로(홈 기준). 없으면 제목으로 자동 생성한 썸네일
 *  length  영상 길이 "11:02" (선택)
 *  desc    한 줄 설명 (선택)
 *  status  "draft" 면 "준비 중" 표시, 클릭해도 이동하지 않음
 */
window.VIDEOS = [
  { slug: "example-build", title: "예시 빌드 상세 페이지", date: "2026-12-08", tags: ["예시"], thumb: "", length: "", desc: "연출 패턴 15종을 한눈에 보는 예시 페이지" },
  { slug: "duelist-campaign-skill-combo", title: "듀얼리스트 캠페인 스킬 콤보", date: "2026-12-07", tags: ["듀얼리스트", "캠페인", "스킬 콤보"], thumb: "", length: "11:02", desc: "보스를 녹이는 국민 스킬 콤보 순서와 이유, 이동 속도 페널티 93% 감소" }
];
