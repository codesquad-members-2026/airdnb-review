import pptxgen from 'pptxgenjs';

const pptx = new pptxgen();
const FONT_FACE = process.env.PPTX_FONT_FACE ?? 'Apple SD Gothic Neo';
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'CodeSquad Review';
pptx.company = 'CodeSquad';
pptx.subject = '숙박 예약 프로젝트 최종 공통 리뷰';
pptx.title = '숙박 예약 프로젝트 최종 공통 리뷰';
pptx.lang = 'ko-KR';
pptx.theme = {
  headFontFace: FONT_FACE,
  bodyFontFace: FONT_FACE,
  lang: 'ko-KR',
};
pptx.defineLayout({ name: 'LAYOUT_WIDE', width: 13.333, height: 7.5 });

const C = {
  ink: '18202A',
  muted: '5C6675',
  soft: 'EEF2F6',
  line: 'D6DEE8',
  blue: '2B6CB0',
  green: '2F855A',
  amber: 'B7791F',
  red: 'C53030',
  white: 'FFFFFF',
  navy: '101827',
  bg: 'F8FAFC',
};

const W = 13.333;
const H = 7.5;

function addFooter(slide, n) {
  slide.addText(`숙박 예약 프로젝트 최종 공통 리뷰 · ${String(n).padStart(2, '0')}`, {
    x: 0.55,
    y: 7.08,
    w: 5.8,
    h: 0.18,
    fontFace: FONT_FACE,
    fontSize: 6.5,
    color: '7A8494',
    margin: 0,
    fit: 'shrink',
  });
}

function addTitle(slide, title, kicker, n) {
  slide.background = { color: C.bg };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: W, h: 0.16, fill: { color: C.blue }, line: { color: C.blue } });
  slide.addText(kicker, {
    x: 0.55,
    y: 0.42,
    w: 2.4,
    h: 0.25,
    fontSize: 8.5,
    bold: true,
    color: C.blue,
    margin: 0,
    fit: 'shrink',
  });
  slide.addText(title, {
    x: 0.55,
    y: 0.78,
    w: 8.4,
    h: 0.56,
    fontSize: 23,
    bold: true,
    color: C.ink,
    margin: 0,
    breakLine: false,
    fit: 'shrink',
  });
  addFooter(slide, n);
}

function bulletList(slide, items, x, y, w, options = {}) {
  const fontSize = options.fontSize ?? 14;
  const gap = options.gap ?? 0.44;
  const color = options.color ?? C.ink;
  items.forEach((item, i) => {
    const yy = y + i * gap;
    slide.addShape(pptx.ShapeType.ellipse, {
      x,
      y: yy + 0.11,
      w: 0.09,
      h: 0.09,
      fill: { color: options.dotColor ?? C.blue },
      line: { color: options.dotColor ?? C.blue },
    });
    slide.addText(item, {
      x: x + 0.22,
      y: yy,
      w,
      h: gap * 0.82,
      fontSize,
      color,
      margin: 0,
      fit: 'shrink',
      breakLine: false,
    });
  });
}

function label(slide, text, x, y, w, color = C.blue) {
  slide.addText(text, {
    x,
    y,
    w,
    h: 0.28,
    fontSize: 8,
    bold: true,
    color,
    margin: 0,
    fit: 'shrink',
  });
}

function quote(slide, text, sub, x, y, w, color = C.navy) {
  slide.addShape(pptx.ShapeType.rect, {
    x,
    y,
    w,
    h: 1.2,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.line, transparency: 10 },
  });
  slide.addText(text, {
    x: x + 0.28,
    y: y + 0.22,
    w: w - 0.56,
    h: 0.48,
    fontSize: 15,
    bold: true,
    color,
    margin: 0,
    fit: 'shrink',
  });
  if (sub) {
    slide.addText(sub, {
      x: x + 0.28,
      y: y + 0.74,
      w: w - 0.56,
      h: 0.25,
      fontSize: 8.5,
      color: C.muted,
      margin: 0,
      fit: 'shrink',
    });
  }
}

function card(slide, title, body, x, y, w, h, color = C.blue) {
  slide.addShape(pptx.ShapeType.rect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.line },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x,
    y,
    w: 0.08,
    h,
    fill: { color },
    line: { color },
  });
  slide.addText(title, {
    x: x + 0.28,
    y: y + 0.22,
    w: w - 0.48,
    h: 0.32,
    fontSize: 13,
    bold: true,
    color: C.ink,
    margin: 0,
    fit: 'shrink',
  });
  slide.addText(body, {
    x: x + 0.28,
    y: y + 0.66,
    w: w - 0.48,
    h: h - 0.86,
    fontSize: 9.2,
    color: C.muted,
    breakLine: false,
    margin: 0,
    fit: 'shrink',
    valign: 'top',
  });
}

function addNotes(slide, text) {
  slide.addNotes(text);
}

let n = 1;

{
  const slide = pptx.addSlide();
  slide.background = { color: C.navy };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: W, h: H, fill: { color: C.navy }, line: { color: C.navy } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.22, h: H, fill: { color: C.green }, line: { color: C.green } });
  slide.addText('숙박 예약 프로젝트', { x: 0.75, y: 1.38, w: 6.5, h: 0.34, fontSize: 13, bold: true, color: '9AE6B4', margin: 0 });
  slide.addText('최종 공통 리뷰', { x: 0.72, y: 1.88, w: 8.3, h: 0.72, fontSize: 34, bold: true, color: C.white, margin: 0, fit: 'shrink' });
  slide.addText('6개월 백엔드 부트캠프 마지막 프로젝트를 포트폴리오 언어로 정리하기', {
    x: 0.76,
    y: 2.82,
    w: 8.5,
    h: 0.35,
    fontSize: 14,
    color: 'D8DEE9',
    margin: 0,
    fit: 'shrink',
  });
  quote(slide, '완성도보다 더 중요한 것: 무엇을 배웠고, 어디까지 제품으로 닫았는가', '30분 리뷰 자료 · 칭찬 / 보완점 / 포트폴리오 정리', 0.76, 4.55, 8.6, C.ink);
  slide.addText('2026.06.26', { x: 10.45, y: 6.85, w: 2.05, h: 0.2, fontSize: 8, color: 'AAB4C3', align: 'right', margin: 0 });
  addNotes(slide, '오늘은 완성 여부만 보는 시간이 아니라, 마지막 프로젝트를 취업 포트폴리오로 어떻게 바꿀지 이야기합니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '오늘 리뷰의 관점', 'FRAME', n);
  quote(slide, '좋은 프로젝트는 기능이 많은 프로젝트가 아니라, 문제를 발견하고 판단한 흔적이 있는 프로젝트다.', '', 0.72, 1.72, 11.9, C.ink);
  card(slide, '완성 여부만 보지 않는다', '마지막 프로젝트는 언제나 아쉬움이 남는다. 대신 왜 미완성인지, 어디까지 검증했는지를 본다.', 0.78, 3.35, 3.7, 1.65, C.blue);
  card(slide, '제품으로 닫았는지 본다', '기능 구현, 브랜치 병합, 빌드, 테스트, README까지 이어져야 최종 산출물이다.', 4.82, 3.35, 3.7, 1.65, C.green);
  card(slide, '설명 가능한 경험을 본다', '면접에서는 기능 목록보다 문제, 선택지, 결정, 결과를 말할 수 있어야 한다.', 8.86, 3.35, 3.7, 1.65, C.amber);
  addNotes(slide, '완벽한 서비스가 목표였다기보다, 실무에 가까운 실패와 복구를 경험한 것이 핵심입니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '전체 총평', 'SUMMARY', n);
  slide.addText('두 팀 모두 CRUD 너머의 실제 서비스 문제를 만났다.', { x: 0.75, y: 1.55, w: 10.8, h: 0.42, fontSize: 20, bold: true, color: C.ink, margin: 0, fit: 'shrink' });
  const items = [
    ['검색', '숙소 목록, 지도, 지역/가격/인원 조건'],
    ['예약', '날짜 검증, 중복 방지, 상태 관리'],
    ['결제', '외부 API, 실패, 복구, 트랜잭션 경계'],
    ['인증', 'OAuth/JWT, 쿠키, 권한, 보호 라우트'],
    ['운영', '테스트, 문서, 빌드, 브랜칭, 재현성'],
  ];
  items.forEach((it, i) => {
    const x = 0.75 + i * 2.48;
    slide.addShape(pptx.ShapeType.rect, { x, y: 2.62, w: 2.05, h: 1.55, rectRadius: 0.08, fill: { color: C.white }, line: { color: C.line } });
    slide.addText(it[0], { x: x + 0.18, y: 2.88, w: 1.7, h: 0.28, fontSize: 15, bold: true, color: [C.blue, C.green, C.amber, C.red, C.navy][i], align: 'center', margin: 0, fit: 'shrink' });
    slide.addText(it[1], { x: x + 0.18, y: 3.32, w: 1.7, h: 0.44, fontSize: 8.5, color: C.muted, align: 'center', margin: 0, fit: 'shrink' });
  });
  slide.addShape(pptx.ShapeType.rect, { x: 0.75, y: 5.24, w: 11.8, h: 0.9, rectRadius: 0.08, fill: { color: 'FFF7E6' }, line: { color: 'F1D6A5' } });
  slide.addText('아쉬운 점은 기능이 적어서가 아니라, 최종 산출물의 재현성·브랜칭·빌드·문서화가 덜 닫힌 것이다.', { x: 1.02, y: 5.55, w: 11.2, h: 0.28, fontSize: 12, bold: true, color: '744210', margin: 0, fit: 'shrink' });
  addNotes(slide, '기능 범위는 충분히 넓었습니다. 이제 중요한 것은 그 기능을 누구나 재현 가능한 형태로 닫는 것입니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '칭찬 1: 도메인다운 문제를 만났다', 'PRAISE', n);
  slide.addText('숙박 예약은 겉보기보다 어렵다.', { x: 0.75, y: 1.55, w: 7.2, h: 0.42, fontSize: 21, bold: true, color: C.ink, margin: 0 });
  bulletList(slide, [
    '예약은 단순 insert가 아니라 날짜 범위와 상태 전이의 문제다.',
    '결제는 외부 API 실패, 중복 요청, 서버 장애 복구가 얽힌다.',
    '검색은 데이터가 적을 때와 많을 때 전혀 다른 문제가 된다.',
    '권한은 로그인 여부보다 "누가 무엇을 할 수 있는가"의 문제다.',
  ], 0.82, 2.35, 7.1, { fontSize: 13.2, gap: 0.55, dotColor: C.green });
  slide.addShape(pptx.ShapeType.rect, { x: 8.55, y: 1.54, w: 3.85, h: 3.95, rectRadius: 0.08, fill: { color: C.white }, line: { color: C.line } });
  label(slide, 'PROJECT DEPTH', 8.85, 1.88, 1.7, C.green);
  slide.addText('CRUD\n너머', { x: 8.95, y: 2.42, w: 3.02, h: 1.05, fontSize: 31, bold: true, color: C.navy, align: 'center', margin: 0 });
  slide.addText('예약 · 결제 · 검색 · 인증 · 권한', { x: 9.05, y: 3.95, w: 2.8, h: 0.32, fontSize: 10, bold: true, color: C.muted, align: 'center', margin: 0, fit: 'shrink' });
  addNotes(slide, '게시판 프로젝트에서는 만나기 어려운 실제 서비스형 문제를 직접 만난 것이 가장 큰 수확입니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '칭찬 2: 예약을 서비스의 중심으로 다뤘다', 'PRAISE', n);
  const steps = [
    ['검색', '조건 입력'],
    ['상세', '날짜/인원 확인'],
    ['예약', '중복 검증'],
    ['결제', '외부 API'],
    ['내 예약', '조회/취소'],
  ];
  steps.forEach((s, i) => {
    const x = 0.85 + i * 2.38;
    slide.addShape(pptx.ShapeType.roundRect, { x, y: 2.25, w: 1.7, h: 0.88, rectRadius: 0.06, fill: { color: i === 2 ? 'E6F4EA' : C.white }, line: { color: i === 2 ? C.green : C.line } });
    slide.addText(s[0], { x, y: 2.43, w: 1.7, h: 0.22, fontSize: 13, bold: true, color: i === 2 ? C.green : C.ink, align: 'center', margin: 0 });
    slide.addText(s[1], { x, y: 2.72, w: 1.7, h: 0.18, fontSize: 7.5, color: C.muted, align: 'center', margin: 0 });
    if (i < steps.length - 1) slide.addShape(pptx.ShapeType.line, { x: x + 1.78, y: 2.69, w: 0.48, h: 0, line: { color: C.line, width: 1.4, beginArrowType: 'none', endArrowType: 'triangle' } });
  });
  card(slide, '좋았던 포인트', '중복 예약 방지, 상태 관리, 본인 예약 조회/취소, 호스트 관점의 예약 관리까지 숙박 서비스의 핵심 규칙을 다루려 했다.', 0.88, 4.3, 5.65, 1.45, C.green);
  card(slide, '포트폴리오 언어', '"예약 날짜 중복을 막기 위해 어떤 데이터 구조와 DB 제약을 선택했는가"를 설명하면 강한 소재가 된다.', 6.87, 4.3, 5.65, 1.45, C.blue);
  addNotes(slide, '숙박 서비스의 중심은 예약입니다. 이 부분을 CRUD가 아니라 도메인 규칙으로 다룬 점을 칭찬합니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '칭찬 3: 테스트가 설계 피드백이 되기 시작했다', 'PRAISE', n);
  slide.addText('테스트는 점수 받으려고 쓰는 코드가 아니라, 시스템의 거짓말을 잡는 장치다.', { x: 0.78, y: 1.6, w: 10.5, h: 0.34, fontSize: 17, bold: true, color: C.ink, margin: 0, fit: 'shrink' });
  card(slide, 'Context load', '설정 누락과 migration 문제를 바로 드러낸다.', 0.85, 2.45, 2.7, 1.35, C.blue);
  card(slide, 'Service / Entity', '도메인 규칙과 fixture 상태를 검증한다.', 3.85, 2.45, 2.7, 1.35, C.green);
  card(slide, 'Repository', 'DB 제약과 query 동작을 확인한다.', 6.85, 2.45, 2.7, 1.35, C.amber);
  card(slide, 'Integration', '동시성, 결제, 실제 DB 차이를 잡아낸다.', 9.85, 2.45, 2.7, 1.35, C.red);
  quote(slide, '실패한 테스트는 프로젝트를 망친 것이 아니라, 아직 닫히지 않은 위험을 알려준 것이다.', '', 1.05, 5.08, 11.05, C.ink);
  addNotes(slide, '테스트 실패를 부끄러워하기보다, 어떤 위험을 드러냈는지 정리하는 것이 중요합니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '칭찬 4: 성능과 동시성을 실제로 파고들었다', 'PRAISE', n);
  slide.addShape(pptx.ShapeType.rect, { x: 0.9, y: 1.9, w: 5.35, h: 3.72, rectRadius: 0.08, fill: { color: C.white }, line: { color: C.line } });
  label(slide, 'CONCURRENCY', 1.22, 2.2, 1.5, C.red);
  slide.addText('결제 중 DB 락을 오래 잡으면\n같은 숙소의 요청이 줄줄이 막힌다.', { x: 1.2, y: 2.75, w: 4.65, h: 0.7, fontSize: 16, bold: true, color: C.ink, margin: 0, fit: 'shrink' });
  bulletList(slide, ['외부 API 호출을 트랜잭션 밖으로 분리', '짧은 트랜잭션과 복구 스위퍼 설계', '동시 요청 테스트로 위험 확인'], 1.22, 4.02, 4.45, { fontSize: 9.5, gap: 0.36, dotColor: C.red });
  slide.addShape(pptx.ShapeType.rect, { x: 7.05, y: 1.9, w: 5.35, h: 3.72, rectRadius: 0.08, fill: { color: C.white }, line: { color: C.line } });
  label(slide, 'SEARCH PERFORMANCE', 7.37, 2.2, 2, C.blue);
  slide.addText('검색이 느릴 때는\n시계를 보지 말고 실행 계획을 본다.', { x: 7.35, y: 2.75, w: 4.65, h: 0.7, fontSize: 16, bold: true, color: C.ink, margin: 0, fit: 'shrink' });
  bulletList(slide, ['LIKE, ORDER BY, index 선택 문제 분리', 'spatial index, SRID, Hibernate function', '남은 리스크를 문서로 기록'], 7.37, 4.02, 4.45, { fontSize: 9.5, gap: 0.36, dotColor: C.blue });
  addNotes(slide, '성능 문제를 실제 데이터와 실행 계획으로 추적한 경험은 포트폴리오에서 강한 소재입니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '칭찬 5: 통합과 AI 활용을 피하지 않았다', 'PRAISE', n);
  card(slide, '프론트 통합', 'mock 화면에서 실제 API로 넘어가며 인증, CORS, 쿠키/JWT, redirect, 에러 메시지 문제를 만났다.', 0.9, 1.85, 5.55, 1.75, C.blue);
  card(slide, '계약 자동화', 'OpenAPI와 generated client를 시도하며 프론트-백엔드 계약 관리의 장점과 비용을 경험했다.', 6.85, 1.85, 5.55, 1.75, C.green);
  card(slide, 'AI Agent 활용', '코드 생성 속도를 높였지만, 중요한 기준은 생성된 코드를 읽고 검증하고 팀 코드로 편입했는가다.', 0.9, 4.05, 5.55, 1.75, C.amber);
  card(slide, '좋은 회고 포인트', 'AI가 만든 코드에서 어떤 오류를 발견했고, 어떤 테스트/빌드로 검증했는지를 말할 수 있어야 한다.', 6.85, 4.05, 5.55, 1.75, C.red);
  addNotes(slide, '백엔드 취업 준비생에게도 프론트 연동 경험과 AI 결과물 검증 경험은 중요한 실무 감각입니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '가장 큰 보완점: 최종 산출물은 재현 가능해야 한다', 'GAP', n);
  slide.addText('"제 컴퓨터에서는 돼요"는 마지막 날 가장 위험한 말이다.', { x: 0.78, y: 1.55, w: 9.6, h: 0.38, fontSize: 19, bold: true, color: C.red, margin: 0, fit: 'shrink' });
  const checks = [
    ['기본 브랜치', '최신 코드가 보이는가'],
    ['백엔드', './gradlew test 통과'],
    ['프론트', 'npm ci && npm run build 통과'],
    ['문서', '환경 변수와 실행 순서'],
    ['데모', '핵심 시나리오 재현'],
  ];
  checks.forEach((c, i) => {
    const y = 2.3 + i * 0.7;
    slide.addShape(pptx.ShapeType.rect, { x: 1.02, y, w: 0.32, h: 0.32, fill: { color: i < 2 ? 'FEE2E2' : 'FFF7E6' }, line: { color: i < 2 ? C.red : C.amber } });
    slide.addText(c[0], { x: 1.62, y: y - 0.02, w: 2.15, h: 0.28, fontSize: 12, bold: true, color: C.ink, margin: 0 });
    slide.addText(c[1], { x: 3.82, y: y, w: 6.4, h: 0.24, fontSize: 10.5, color: C.muted, margin: 0 });
  });
  quote(slide, '기능 구현 완료의 정의 = 병합 + 빌드 + 테스트 + README', '', 1.02, 6.0, 11.0, C.ink);
  addNotes(slide, '최종 산출물은 기본 브랜치에서 누구나 같은 결과를 얻을 수 있어야 합니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '보완 1: 브랜칭 전략은 협업 장치다', 'GAP', n);
  slide.addShape(pptx.ShapeType.line, { x: 1.05, y: 3.15, w: 10.7, h: 0, line: { color: C.line, width: 2 } });
  const branches = [
    ['feature', '구현'],
    ['PR', '리뷰'],
    ['develop', '통합'],
    ['test', '검증'],
    ['release', '최종'],
  ];
  branches.forEach((b, i) => {
    const x = 0.85 + i * 2.55;
    slide.addShape(pptx.ShapeType.ellipse, { x, y: 2.72, w: 0.86, h: 0.86, fill: { color: i === 2 ? C.green : C.white }, line: { color: i === 2 ? C.green : C.line, width: 1.2 } });
    slide.addText(String(i + 1), { x, y: 2.95, w: 0.86, h: 0.2, fontSize: 10, bold: true, color: i === 2 ? C.white : C.muted, align: 'center', margin: 0 });
    slide.addText(b[0], { x: x - 0.35, y: 3.85, w: 1.55, h: 0.22, fontSize: 10.5, bold: true, color: C.ink, align: 'center', margin: 0, fit: 'shrink' });
    slide.addText(b[1], { x: x - 0.35, y: 4.18, w: 1.55, h: 0.18, fontSize: 7.5, color: C.muted, align: 'center', margin: 0 });
  });
  card(slide, '핵심 메시지', '배포 브랜치에 없는 코드는 실무에서 없는 기능처럼 취급된다. 최종 발표 전에는 최종 브랜치를 하나로 고정해야 한다.', 1.02, 5.22, 11.1, 1.1, C.green);
  addNotes(slide, '브랜칭은 Git 사용법 문제가 아니라 제품을 닫는 협업 방식입니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '보완 2: 빌드와 API 계약은 먼저 녹색이어야 한다', 'GAP', n);
  slide.addText('화면이 많아도 빌드가 실패하면 리뷰는 거기서 멈춘다.', { x: 0.78, y: 1.54, w: 9.2, h: 0.34, fontSize: 18, bold: true, color: C.ink, margin: 0, fit: 'shrink' });
  card(slide, 'Generated client 누락', '생성물을 커밋할지, prebuild에서 생성할지 팀 규칙이 필요하다.', 0.9, 2.35, 3.65, 1.55, C.red);
  card(slide, 'Query parameter 불일치', 'nested object와 flat parameter 중 하나로 계약을 고정해야 한다.', 4.85, 2.35, 3.65, 1.55, C.amber);
  card(slide, 'Lint/Hook 오류', '일부는 스타일이 아니라 런타임 버그로 이어질 수 있다.', 8.8, 2.35, 3.65, 1.55, C.blue);
  slide.addShape(pptx.ShapeType.rect, { x: 1.25, y: 5.05, w: 10.75, h: 0.62, rectRadius: 0.08, fill: { color: 'E6F4EA' }, line: { color: 'B7DEC4' } });
  slide.addText('최종 주차 우선순위: 새 기능 < npm run build < ./gradlew test < 핵심 시나리오 데모', { x: 1.55, y: 5.25, w: 10.15, h: 0.22, fontSize: 12, bold: true, color: C.green, margin: 0, fit: 'shrink' });
  addNotes(slide, '빌드 실패는 가장 먼저 보이는 버그입니다. API 계약은 구현 중 계속 맞춰야 합니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '보완 3: 인증과 테스트 환경은 빨리 현실로 가져와야 한다', 'GAP', n);
  slide.addShape(pptx.ShapeType.rect, { x: 0.92, y: 1.78, w: 5.48, h: 3.75, rectRadius: 0.08, fill: { color: C.white }, line: { color: C.line } });
  label(slide, 'AUTH', 1.2, 2.1, 1.0, C.blue);
  bulletList(slide, ['초기 current user stub은 괜찮다.', '오래 남으면 권한 테스트가 거짓 안정감을 준다.', '401, 403, role mismatch를 API와 화면에서 검증해야 한다.'], 1.2, 2.72, 4.75, { fontSize: 10.5, gap: 0.48, dotColor: C.blue });
  slide.addShape(pptx.ShapeType.rect, { x: 6.95, y: 1.78, w: 5.48, h: 3.75, rectRadius: 0.08, fill: { color: C.white }, line: { color: C.line } });
  label(slide, 'DB TEST', 7.23, 2.1, 1.2, C.amber);
  bulletList(slide, ['H2와 MySQL은 같지 않다.', 'spatial type, lock, index behavior는 DB별 차이가 크다.', 'DB 기능을 깊게 쓰면 Testcontainers가 더 설명력 있다.'], 7.23, 2.72, 4.75, { fontSize: 10.5, gap: 0.48, dotColor: C.amber });
  addNotes(slide, '인증 stub과 H2 테스트는 개발 초반에는 도움이 되지만, 마지막에는 실제 운영 환경과 가까워져야 합니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '보완 4: 상태 전이는 표로 정리해야 한다', 'GAP', n);
  const rows = [
    ['예약', '대기', '확정', '취소/만료'],
    ['결제', '준비', '진행 중', '성공/실패/환불 필요'],
    ['리뷰', '작성 가능', '작성 완료', '중복 방지'],
    ['숙소', '승인 대기', '활성', '비활성/삭제'],
  ];
  rows.forEach((r, i) => {
    const y = 1.75 + i * 0.9;
    slide.addText(r[0], { x: 0.95, y: y + 0.17, w: 1.15, h: 0.22, fontSize: 12, bold: true, color: C.ink, margin: 0 });
    for (let j = 1; j < r.length; j++) {
      const x = 2.35 + (j - 1) * 3.05;
      slide.addShape(pptx.ShapeType.roundRect, { x, y, w: 2.35, h: 0.58, rectRadius: 0.05, fill: { color: ['EEF6FF', 'E6F4EA', 'FFF7E6'][j - 1] }, line: { color: C.line } });
      slide.addText(r[j], { x: x + 0.12, y: y + 0.18, w: 2.1, h: 0.18, fontSize: 9.5, bold: j === 2, color: C.ink, align: 'center', margin: 0, fit: 'shrink' });
      if (j < r.length - 1) slide.addShape(pptx.ShapeType.line, { x: x + 2.45, y: y + 0.29, w: 0.42, h: 0, line: { color: C.line, width: 1.1, endArrowType: 'triangle' } });
    }
  });
  quote(slide, '상태가 많아질수록 코드보다 먼저 "어떤 이벤트가 어떤 상태를 바꾸는가"를 보여줘야 한다.', '', 1.02, 5.75, 11.05, C.ink);
  addNotes(slide, '상태 전이표는 구현자에게도, 면접관에게도 복잡한 도메인을 이해시키는 가장 빠른 도구입니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '보완 5: README는 첫 화면이다', 'GAP', n);
  slide.addText('완벽한 척보다 정확한 보고가 낫다.', { x: 0.78, y: 1.54, w: 7.2, h: 0.34, fontSize: 18, bold: true, color: C.ink, margin: 0 });
  bulletList(slide, [
    '백엔드/프론트 실행 명령',
    '필요한 환경 변수와 Docker/MySQL 실행 방법',
    'OpenAPI 갱신 및 generated client 생성 방법',
    '테스트 명령과 현재 통과 기준',
    '구현 완료/미완료 기능과 알려진 이슈',
  ], 0.95, 2.35, 6.4, { fontSize: 12.5, gap: 0.5, dotColor: C.green });
  slide.addShape(pptx.ShapeType.rect, { x: 8.35, y: 1.78, w: 3.65, h: 3.92, rectRadius: 0.08, fill: { color: C.navy }, line: { color: C.navy } });
  slide.addText('README', { x: 8.7, y: 2.2, w: 2.95, h: 0.28, fontSize: 16, bold: true, color: C.white, align: 'center', margin: 0 });
  slide.addText('상태\n재현\n한계\n다음 계획', { x: 8.76, y: 3.02, w: 2.82, h: 1.8, fontSize: 24, bold: true, color: '9AE6B4', align: 'center', margin: 0, fit: 'shrink' });
  addNotes(slide, '문서는 마지막 장식이 아닙니다. 특히 취업 포트폴리오에서는 README가 첫인상입니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '포트폴리오로 가져갈 좋은 소재', 'PORTFOLIO', n);
  const topics = [
    ['예약 중복 방지', '날짜 단위 모델링, DB 제약, 동시 요청 검증'],
    ['결제 트랜잭션 경계', '외부 API와 DB 락 분리, 실패 복구'],
    ['검색 성능 개선', '실행 계획, 인덱스, spatial query'],
    ['API 계약 관리', 'OpenAPI, generated client, 빌드 재현성'],
    ['인증/권한', 'OAuth/JWT, 401/403, role 검증'],
    ['공통 오류 응답', 'ErrorCode, 예외 처리, 화면 메시지'],
  ];
  topics.forEach((t, i) => {
    const x = 0.85 + (i % 3) * 4.08;
    const y = 1.72 + Math.floor(i / 3) * 1.82;
    card(slide, t[0], t[1], x, y, 3.58, 1.32, [C.green, C.blue, C.amber, C.red, C.navy, C.green][i]);
  });
  slide.addText('"Airbnb 클론"보다 "내가 해결한 문제"가 더 강한 제목이다.', { x: 1.1, y: 5.85, w: 10.7, h: 0.28, fontSize: 13, bold: true, color: C.ink, align: 'center', margin: 0, fit: 'shrink' });
  addNotes(slide, '포트폴리오에서는 클론이라는 이름보다 문제 해결 서사를 전면에 놓아야 합니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '면접에서는 이렇게 말하자', 'PORTFOLIO', n);
  slide.addText('나쁜 답변', { x: 0.92, y: 1.72, w: 2, h: 0.24, fontSize: 10, bold: true, color: C.red, margin: 0 });
  quote(slide, '"숙소 예약 서비스를 만들었습니다."', '', 0.92, 2.05, 4.9, C.red);
  slide.addText('좋은 답변', { x: 6.55, y: 1.72, w: 2, h: 0.24, fontSize: 10, bold: true, color: C.green, margin: 0 });
  quote(slide, '"예약 날짜 중복을 막기 위해 날짜 단위 엔티티와 DB 제약을 고민했고, 동시 요청 테스트로 검증했습니다."', '', 6.55, 2.05, 5.85, C.green);
  quote(slide, '"결제 capture 중 외부 API를 트랜잭션 안에서 호출하면 DB 락이 길어져서, 짧은 트랜잭션으로 분리했습니다."', '', 6.55, 3.55, 5.85, C.blue);
  quote(slide, '"generated client 도입 중 query parameter 계약 불일치로 빌드가 깨졌고, 계약 관리의 중요성을 배웠습니다."', '', 6.55, 5.05, 5.85, C.amber);
  addNotes(slide, '면접에서는 무엇을 만들었는지가 아니라 어떤 문제를 어떤 근거로 해결했는지를 말해야 합니다.');
}

n++;
{
  const slide = pptx.addSlide();
  addTitle(slide, '앞으로 2주: 새 기능보다 정리', 'NEXT', n);
  const plan = [
    ['1', '최종 브랜치 정리와 태그 생성'],
    ['2', '백엔드 테스트 전체 통과'],
    ['3', '프론트 build/lint 통과'],
    ['4', 'README와 실행 문서 재작성'],
    ['5', '핵심 시나리오 GIF/스크린샷 추가'],
    ['6', '기술 회고: 문제 → 선택지 → 결정 → 결과'],
  ];
  plan.forEach((p, i) => {
    const y = 1.65 + i * 0.72;
    slide.addShape(pptx.ShapeType.ellipse, { x: 1.05, y, w: 0.42, h: 0.42, fill: { color: i < 3 ? C.green : C.blue }, line: { color: i < 3 ? C.green : C.blue } });
    slide.addText(p[0], { x: 1.05, y: y + 0.1, w: 0.42, h: 0.14, fontSize: 7.5, bold: true, color: C.white, align: 'center', margin: 0 });
    slide.addText(p[1], { x: 1.75, y: y + 0.08, w: 7.8, h: 0.22, fontSize: 12.5, color: C.ink, margin: 0, fit: 'shrink' });
  });
  card(slide, '정리의 목표', '새 기능을 더 붙이는 것이 아니라, 이미 만든 기능을 다른 사람이 실행하고 이해하고 믿을 수 있게 만드는 것이다.', 9.15, 2.1, 3.1, 2.25, C.green);
  addNotes(slide, '과정은 끝났지만 프로젝트는 포트폴리오로 다듬을 수 있습니다. 2주만 정리해도 완성도가 크게 달라집니다.');
}

n++;
{
  const slide = pptx.addSlide();
  slide.background = { color: C.navy };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: W, h: H, fill: { color: C.navy }, line: { color: C.navy } });
  slide.addText('마무리 메시지', { x: 0.78, y: 0.8, w: 3.0, h: 0.3, fontSize: 12, bold: true, color: '9AE6B4', margin: 0 });
  slide.addText('만든 사람에서\n설명하고 운영할 수 있는 사람으로', { x: 0.78, y: 1.58, w: 9.7, h: 1.42, fontSize: 32, bold: true, color: C.white, margin: 0, fit: 'shrink' });
  bulletList(slide, [
    '완성하지 못한 부분은 실패가 아니라 학습 데이터다.',
    '문제를 숨기지 않고 정확히 설명하는 태도가 중요하다.',
    '6개월 차에 이 정도 문제를 직접 만난 것은 충분히 의미 있다.',
    '이제 프로젝트를 포트폴리오 언어로 정리하자.',
  ], 1.02, 4.05, 9.3, { fontSize: 13, gap: 0.47, color: C.white, dotColor: '9AE6B4' });
  slide.addText('끝', { x: 11.62, y: 6.82, w: 0.7, h: 0.2, fontSize: 8, color: 'AAB4C3', align: 'right', margin: 0 });
  addNotes(slide, '마지막 프로젝트는 늘 아쉽습니다. 그래도 만난 문제는 진짜였고, 잘 정리하면 좋은 포트폴리오가 됩니다.');
}

await pptx.writeFile({ fileName: '/Users/honux/Projects/airdnb-review/common-review-slides.pptx' });
