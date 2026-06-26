# Team 2 최종 리뷰

리뷰 기준 시점: 2026-06-26  
리뷰 기준 브랜치: 기본 브랜치 `7c948e9`

## 현재 상태 요약

Team 2는 중간 리뷰 이후 백엔드 완성도가 크게 올라갔다. 숙소 검색/상세/호스트 관리, 예약 생성/취소, 위시리스트, 인증/JWT/OAuth, 결제, 리뷰, 지도/주소 연동, 공통 응답과 예외 처리까지 넓은 기능 범위를 구현했다. 백엔드 테스트도 25개 테스트 파일까지 늘었고, 최종 기준 `./gradlew test`가 통과한다.

프론트엔드는 화면 수와 기능 범위가 넓다. 홈, 검색 결과/지도, 상세, 예약/결제, 여행 목록, 예약 취소, 리뷰 작성, 위시리스트, 호스트 등록, 관리자 화면까지 사용자가 볼 수 있는 화면이 많이 준비되어 있다. 하지만 빌드 재현성은 아직 부족하다. generated API client가 커밋되어 있지 않고, `npm run generate:api` 이후에도 generated 타입과 사용 코드가 맞지 않아 `npm run build`가 실패한다.

## 검증 결과

- `apps/backend`에서 `./gradlew test`: 성공
- `apps/frontend`에서 `npm ci`: 성공
- `apps/frontend`에서 `npm run build`: 실패
- 최초 빌드 실패 원인: `src/shared/api/generated/*` 파일 누락
- `npm run generate:api` 실행: 성공
- 생성 후 재빌드 결과: 실패
- 생성 후 실패 원인: generated React Query 타입과 사용 코드 불일치. 예: `getListings` query 타입이 `{ condition, pageRequest }` 구조를 기대하지만 생성물 일부에서 `'pageRequest.page'` 형태가 만들어짐
- `apps/frontend`에서 `npm run lint`: 실패, React hooks/refresh 규칙 위반 23 errors, 2 warnings
- 프론트 테스트 파일: 확인되지 않음

## 잘한 점

- 백엔드가 최종일 기준으로 테스트를 통과한다. 중간 리뷰 때 실패하던 CORS/test fixture/unique 제약 문제를 정리한 점이 좋다.
- 도메인 범위가 넓다. 숙소, 예약, 위시리스트에 그치지 않고 인증, 결제, 리뷰, 지도/지역 코드까지 실제 서비스에 가까운 기능을 붙였다.
- 인증 구현이 이전 stub 단계에서 발전했다. JWT provider, cookie provider, Security filter, OAuth success/failure handler, UserDetailsService가 들어와 있어 실제 로그인 흐름으로 가려는 방향이 보인다.
- 예약 도메인에서 `ReservationDate`를 따로 두고 날짜 단위 중복을 제어하려는 접근은 좋다. 숙박 서비스의 핵심 규칙을 잘 잡은 설계다.
- 리뷰 요약, 평점 bucket, 예약 후 리뷰 작성 같은 확장 기능은 서비스 완성도를 높인다.
- 프론트 화면을 빠르게 많이 만든 점은 장점이다. 최종 발표 시나리오를 구성할 수 있는 화면 재료가 풍부하다.
- OpenAPI 기반 generated client를 도입하려는 방향은 좋다. 백엔드와 프론트 계약을 자동화하려는 시도 자체는 바람직하다.

## 반드시 보완할 점

### 1. 프론트 빌드를 재현 가능하게 만들어야 한다

현재 가장 큰 문제는 `npm run build`가 실패한다는 점이다. generated client가 없어서 한 번 실패하고, 생성 후에도 타입이 맞지 않아 다시 실패한다. 최종 프로젝트에서는 "백엔드는 통과하지만 프론트는 빌드 안 됨"이 가장 먼저 보이는 리스크가 된다.

해결 방향:

- generated client를 커밋할지, `prebuild`에서 자동 생성할지 결정한다.
- 자동 생성 전략을 택한다면 `build` 전에 항상 `generate:api`가 실행되게 한다.
- `openapi.json`의 query parameter 표현을 프론트 사용 코드와 맞춘다.
- generated 파일의 타입을 우회하지 말고, 호출부를 생성 타입에 맞게 고친다.

### 2. OpenAPI 계약이 아직 안정적이지 않다

생성 후에도 `getListings` 계열 타입이 깨지는 것은 OpenAPI 문서와 프론트 호출 방식 사이에 계약 불일치가 있다는 뜻이다. 특히 nested query object를 `condition`, `pageRequest`로 받을지, flat query parameter로 받을지 명확히 해야 한다.

백엔드와 프론트가 함께 결정해야 할 것:

- 검색 조건 query parameter 구조
- pagination parameter 이름
- generated client가 지원하는 형태
- 실제 백엔드 컨트롤러 binding 방식

이 문제는 프론트만의 타입 오류가 아니라 API 계약 문제다.

### 3. lint 실패를 단순 스타일 문제가 아니라 안정성 신호로 봐야 한다

`npm run lint`는 React hooks 관련 오류를 많이 보고한다. 일부는 최신 React lint 규칙이 엄격해서 생긴 오류지만, `StayPending.tsx`의 conditional hook 호출처럼 실제 런타임 버그로 이어질 수 있는 항목도 있다.

우선순위:

- conditional hook 호출 먼저 수정
- ref를 render 중 갱신하는 패턴을 effect 또는 stable callback으로 이동
- modal 초기화 로직에서 effect/setState 패턴 정리
- fast refresh 경고는 상수/유틸을 별도 파일로 분리

### 4. 프론트 테스트가 없다

화면이 많아진 만큼 수동 확인만으로는 회귀를 막기 어렵다. 당장 모든 화면을 테스트할 필요는 없지만, 최소한 다음 흐름은 테스트로 남기는 것이 좋다.

- 검색 조건 입력 후 결과 API 호출
- 상세에서 예약 화면 이동
- 예약 생성 실패 시 오류 표시
- 결제 성공/실패 redirect 처리
- 위시리스트 추가/삭제 실패 처리
- 호스트 숙소 등록 폼 검증

### 5. 백엔드 기능 범위가 넓어진 만큼 문서가 더 필요하다

백엔드는 구현량이 많지만 루트 README는 Notion 링크만 제공한다. 외부 리뷰어나 새 팀원이 저장소만 받아서는 실행 방법, 환경 변수, OAuth/결제 설정, API 생성 방법을 파악하기 어렵다.

최소 README에 들어가야 할 내용:

- 백엔드/프론트 실행 명령
- 필요한 환경 변수
- MySQL/Docker 실행 방법
- OpenAPI 갱신 및 프론트 client 생성 방법
- 테스트 명령과 현재 통과 기준
- 구현 완료/미완료 기능

## 최종 평가

Team 2는 백엔드 기준으로 가장 중요한 안정성 지표인 `./gradlew test`를 최종일에 녹색으로 만들었다는 점이 좋다. 기능 범위도 넓고, 인증/결제/리뷰까지 서비스다운 기능을 많이 구현했다.

반면 프론트는 빌드 재현성이 무너져 있다. 화면은 많이 만들었지만 generated client 전략이 완결되지 않았고, lint와 타입 오류가 남아 있어 최종 산출물로는 아쉬움이 크다. 남은 시간에는 새 화면을 추가하지 말고, `npm run generate:api && npm run build && npm run lint`가 재현 가능하게 통과하도록 정리하는 것이 가장 중요하다.

