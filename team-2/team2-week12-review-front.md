# Team 2 프론트엔드 리뷰

리뷰 기준 시점: 2026-06-15, `develop` 브랜치 `a7fffed`

## 현재 상태 요약

프론트엔드는 React, Vite, TypeScript, React Router, TanStack Query를 사용하고 있으며, 홈/검색/상세/예약 결제/호스트/관리자/마이페이지/위시리스트 화면이 상당히 많이 구현되어 있다. 화면 완성도와 사용자 흐름을 빠르게 만든 점은 좋다.

다만 API 연동 방식이 아직 섞여 있다. 일부는 OpenAPI 기반 generated client를 쓰려고 하고, 일부는 수동 fetch client에서 `http://localhost:8080`을 직접 사용한다. 또한 generated client 산출물이 저장소에 없어, 의존성 설치 후에도 빌드가 바로 재현될지 확인이 필요하다.

현재 로컬에는 `node_modules`가 없어 `npm run build`는 `tsc: command not found`로 실행되지 않았다.

## 잘한 점

- 사용자가 실제로 볼 수 있는 화면을 빠르게 많이 만들었다. 홈, 검색 결과, 숙소 상세, 결제 흐름, 여행 목록, 위시리스트, 호스트 등록 폼까지 범위가 넓다.
- 호스트 등록 폼을 step 단위로 나눈 점이 좋다. 주소, 편의시설, 기본 정보, 수용 인원, 설명, 이미지, 가격을 분리해 사용자가 따라가기 쉽다.
- 예약 결제 화면에서 API mutation, 성공/실패 모달, 예약 정보 변환 함수를 분리하려는 시도가 좋다.
- OpenAPI 기반 클라이언트 자동 생성을 도입하려는 방향은 프론트-백엔드 계약 관리에 도움이 된다.
- 위시리스트 API에서 백엔드 `ApiResponse` envelope를 파싱하고 실패 응답을 `ApiError`로 바꾸는 점이 좋다.

## 우선 보완할 점

### 1. API 클라이언트 전략을 하나로 정리해야 한다

현재 다음 방식이 섞여 있다.

- OpenAPI generated client import
- 수동 `fetch`
- `http://localhost:8080` 하드코딩
- stub query parameter

이 상태로 기능이 늘어나면 인증, 에러 처리, 배포 환경 변수, 타입 관리가 모두 흔들린다.

추천 방향:

- OpenAPI generated client를 쓸 거면 generated 산출물을 재현 가능하게 만든다.
- generated 파일을 커밋할지, 빌드 전에 생성할지 팀 규칙을 정한다.
- 수동 API 파일도 공통 `request` 유틸을 쓰게 한다.
- API base URL은 `VITE_API_BASE_URL`로 통일한다.

### 2. generated client 산출물 누락 여부를 확인해야 한다

`useHostListings.ts`와 예약 화면은 `src/shared/api/generated/...`를 import한다. 그런데 현재 저장소에서 해당 generated 디렉터리가 확인되지 않았다.

해결 선택지:

- generated 코드를 커밋한다.
- `npm run generate:api`를 `prebuild`에 연결한다.
- 로컬 백엔드가 떠 있지 않아도 생성할 수 있도록 OpenAPI JSON/YAML 파일을 저장소에 둔다.

프론트 빌드는 "누구나 clone 후 같은 명령으로 재현"되어야 한다.

### 3. 실제 서버 주소를 코드에 직접 쓰지 않아야 한다

`shared/api/wishlist.ts`에는 `const BASE = 'http://localhost:8080'`가 있다. 배포 환경, 테스트 환경, 로컬 proxy 설정에서 바로 문제가 된다.

추천:

```ts
const BASE = import.meta.env.VITE_API_BASE_URL ?? '';
```

또는 generated client 설정과 같은 config에서 한 번만 관리한다.

### 4. 보호 라우트와 인증 상태 처리가 아직 약하다

현재 라우팅은 많은 페이지를 열어 두고 있으며, 예약/마이페이지/호스트/관리자 화면 접근 제어가 명확히 보이지 않는다. 백엔드 인증이 stub이어도 프론트는 흐름을 먼저 잡을 수 있다.

필요한 처리:

- 비로그인 예약 시 로그인으로 이동
- 게스트가 호스트 페이지 접근 시 차단
- 일반 사용자가 관리자 페이지 접근 시 차단
- 401과 403 응답 메시지 구분

### 5. 정적 데이터와 서버 데이터의 경계를 줄여야 한다

`AppState`가 `LISTINGS[0]`을 기본 선택 숙소로 사용하고, 예약 화면도 `LISTINGS`에서 숙소를 찾는다. 화면 개발에는 빠르지만 실제 API 연결 후에는 데이터 불일치가 생길 수 있다.

다음 단계에서는:

- URL의 listing id로 상세 API를 호출한다.
- 검색 상태는 query string 또는 서버 요청 파라미터로 옮긴다.
- 예약 화면은 상세 API 또는 예약 준비 API 응답을 기준으로 계산한다.

### 6. 테스트가 없다

확인된 프론트 테스트 파일이 없다. 지금부터는 화면이 많아졌기 때문에 최소한 핵심 흐름 테스트를 추가해야 한다.

우선순위:

- 검색 조건 입력 후 결과 페이지 이동
- 상세에서 예약 화면 이동
- 예약 요청 실패 시 오류 모달 표시
- 위시리스트 추가 실패 시 메시지 표시
- 호스트 등록 폼 입력 검증

## 다음 액션 제안

1. `npm ci` 후 `npm run build`를 재실행한다.
2. generated client 생성 전략을 정하고 빌드 재현성을 확보한다.
3. API base URL 하드코딩을 제거한다.
4. 예약/위시리스트/호스트 API 호출을 같은 request 전략으로 통일한다.
5. 보호 라우트를 추가한다.
6. 정적 `LISTINGS` 의존도를 핵심 흐름부터 제거한다.

## 검증 결과

- `apps/frontend`에서 `npm run build` 실행: 실패
- 실패 이유: `tsc: command not found`
- 해석: 의존성 설치 전 상태로 보임. 단, generated client 디렉터리도 저장소에 없어 `npm ci` 이후 추가 빌드 오류가 날 가능성이 있음
