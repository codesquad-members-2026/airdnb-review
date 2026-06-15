# Team 1 프론트엔드 리뷰

리뷰 기준 시점: 2026-06-15, `develop` 브랜치 `7e30bf2`

## 현재 상태 요약

프론트엔드는 React, Vite, TypeScript, React Router, TanStack Query, React Hook Form, Zod, MSW를 사용해 꽤 체계적으로 구성되어 있다. 페이지 라우팅, 보호 라우트, API 호출 레이어, mock handler, 공통 UI 상태 컴포넌트가 준비되어 있어 1-2주차 요구사항 대비 진행이 빠른 편이다.

다만 현재 로컬에는 `node_modules`가 없어 `npm test`는 `vitest: command not found`로 실행되지 않았다. 의존성 설치 후 `npm test`, `npm run build`, `npm run lint`가 실제로 통과하는지 반드시 확인해야 한다.

## 잘한 점

- `features/*/api`, `features/*/model`, `features/*/ui`, `pages`, `shared`로 관심사를 나눈 구조가 좋다.
- `shared/api/httpClient.ts`에서 `credentials: include`, JSON 처리, 204 응답, 공통 에러 변환을 한곳에 모은 점이 좋다.
- `VITE_API_BASE_URL`, `VITE_ENABLE_MOCKS`로 환경별 API 주소와 mock 사용 여부를 분리한 점이 좋다.
- `ProtectedRoute`에서 로그인 여부와 role 기반 접근 제어를 라우터 계층에서 처리한 점이 요구사항과 잘 맞는다.
- `ReservationForm`에서 React Hook Form과 Zod를 사용해 예약 입력 검증을 분리한 점이 좋다.
- MSW handler와 mock fixture가 기능별로 나뉘어 있어 백엔드 API가 늦어져도 화면 개발을 지속할 수 있다.
- OpenAPI 문서를 저장소에 두고 프론트/백엔드 계약으로 삼으려는 방향이 좋다.

## 우선 보완할 점

### 1. mock에서 실제 API로 넘어가는 계획을 명확히 해야 한다

현재 프론트 구조는 mock 기반 개발에 강하다. 이 장점이 오래 유지되면 오히려 실제 백엔드 통합 시점에 문제가 늦게 드러날 수 있다.

다음 주부터는 기능별로 mock을 제거하는 체크리스트를 두는 것이 좋다.

- 숙소 목록: 실제 API 연결
- 숙소 상세: 실제 API 연결
- 예약 생성: 실제 API 연결
- 내 예약 목록: 실제 API 연결
- 로그인 사용자 조회: 실제 API 연결

### 2. 테스트 범위를 화면/흐름으로 넓혀야 한다

현재 확인된 테스트 파일은 `shared/lib/date.test.ts` 하나다. 날짜 유틸 테스트는 좋지만, 프로젝트의 핵심 리스크는 API 상태와 사용자 흐름에 있다.

우선 추가하면 좋은 테스트:

- `ProtectedRoute`: 비로그인 사용자는 `/login`으로 이동하는지
- `ReservationForm`: 잘못된 날짜 입력 시 에러가 표시되는지
- `ReservationForm`: API 실패 시 `ErrorMessage`가 표시되는지
- `httpClient`: 401, 403, 409 응답을 `ApiError`로 변환하는지
- `RoomList`: 빈 목록과 로딩 상태를 표시하는지

### 3. API 계약 이름을 백엔드와 맞춰야 한다

프론트는 `rooms` 중심으로 API 명세와 타입을 구성하고 있다. 백엔드가 `listings` 또는 다른 이름으로 구현하면 통합 비용이 커진다.

결정해야 할 것:

- URI를 `/api/rooms`로 갈지 `/api/listings`로 갈지
- DTO 필드를 `roomId`, `pricePerNight`, `maxGuests`처럼 유지할지
- 예약 생성 API를 `/api/reservations`로 할지 `/api/rooms/{roomId}/reservations`로 할지

이 결정은 프론트만의 문제가 아니라 팀 전체의 API 계약 문제다.

### 4. 상태 관리 도구가 다소 많다

현재 TanStack Query, Zustand, React Hook Form이 함께 들어와 있다. 각각의 역할이 분명하면 괜찮지만, 팀원이 익숙하지 않다면 복잡도가 빠르게 올라간다.

추천 기준:

- 서버 데이터: TanStack Query
- 폼 상태: React Hook Form
- 로그인 UI 선택값 같은 순수 UI 상태: Zustand 또는 Context 중 하나
- 로그인 사용자 정보: 가능하면 TanStack Query의 `/auth/me` 결과를 기준으로 통일

### 5. 성공 이후 사용자 흐름을 더 명확히 만들면 좋다

예약 생성 성공 후 현재는 성공 메시지를 보여준다. 실제 서비스 흐름에서는 예약 목록으로 이동하거나 예약 상세로 이동하는 편이 자연스럽다. API가 예약 ID를 반환하도록 맞추고, 성공 시 `/reservations/{id}` 또는 `/reservations`로 이동하는 흐름을 권장한다.

## 다음 액션 제안

- `npm ci` 후 `npm run build`, `npm test`, `npm run lint` 결과를 README 또는 PR에 남긴다.
- 백엔드와 API URI/DTO 이름을 하루 안에 맞춘다.
- 숙소 목록과 상세부터 실제 API로 교체한다.
- 예약 생성 실패 케이스를 화면에서 직접 확인한다.
- 보호 라우트와 예약 폼 중심으로 테스트를 추가한다.

## 검증 결과

- `apps/frontend`에서 `npm test -- --runInBand` 실행: 실패
- 실패 이유: `vitest: command not found`
- 해석: 소스 실패라기보다 의존성 설치 전 상태로 보임. `npm ci` 이후 재검증 필요
