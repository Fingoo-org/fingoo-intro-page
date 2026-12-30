/** 페이지 곳곳에서 쓰는 링크와 문구. 출시 일정이나 주소가 바뀌면 여기만 고치면 됩니다. */
export const LINKS = {
  googlePlay: "https://play.google.com/store/apps/details?id=app.fingoo.main",
  appStore: "https://apps.apple.com/app/id6748242009",
  kakao: "https://pf.kakao.com/_XQSKn",
  instagram: "https://www.instagram.com/fingoo_official",
  ir: "https://coherent-beak-abf.notion.site/_-FINGOO-_-IR-1911d4287d7480299754e4c8af0fc913?source=copy_link",
  linkareer: "https://linkareer.com/channel/핀구-31113",
  // next.config.mjs에서 Notion 문서로 리다이렉트
  privacy: "/privacy",
  terms: "/terms",
} as const;

export const LAUNCH = {
  date: "2027년 3월 2일",
  title: "핀구 버전 4 런칭",
} as const;

/** 새 탭으로 여는 외부 링크 공통 속성 */
export const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;
