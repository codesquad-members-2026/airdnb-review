# Team 1 백엔드 리뷰

리뷰 기준 시점: 2026-06-15, `develop` 브랜치 `7e30bf2`

## 현재 상태 요약

백엔드는 Spring Boot 3 기반 프로젝트 골격, JPA/Security/OAuth/QueryDSL/Flyway 의존성, MySQL Docker 및 Flyway baseline까지 준비되어 있다. 다만 실제 도메인 구현은 아직 거의 시작 전이며, 현재 소스는 애플리케이션 엔트리포인트와 마이그레이션 중심이다.

실행 확인 결과 `apps/backend`에서 `./gradlew test`는 통과했다. 테스트 통과 자체는 좋지만 현재 테스트가 기본 context load 수준이라, 비즈니스 품질을 보장한다고 보기는 어렵다.

## 잘한 점

- 모노레포 구조가 명확하다. `apps/backend`, `apps/frontend`, `docs`, `infra`를 분리한 점은 협업과 배포 준비에 유리하다.
- Flyway를 초기에 도입한 점이 좋다. DB 스키마를 SQL로 추적하려는 방향은 백엔드 프로젝트에서 중요한 습관이다.
- Spring Security, OAuth2 Client, JPA, Validation, QueryDSL을 미리 고려한 점은 요구사항의 인증/검색/권한 흐름과 잘 맞는다.
- GitHub Actions 배포 workflow, Docker Compose, API 문서 디렉터리까지 준비해 둔 점은 프로젝트 운영 관점에서 긍정적이다.

## 우선 보완할 점

### 1. 백엔드 기능 구현 속도를 올려야 한다

현재 프론트는 많은 화면과 mock API가 준비되어 있지만, 백엔드는 실제 API가 거의 없다. 다음 주에는 "전체 설계"보다 게스트 핵심 흐름을 먼저 세로로 완성해야 한다.

우선순위는 다음 순서가 적절하다.

1. 숙소 목록 조회
2. 숙소 상세 조회
3. 예약 생성
4. 내 예약 목록 조회
5. 예약 취소

이 흐름이 완성되면 프론트의 mock 데이터를 실제 API로 바꿀 수 있다.

### 2. Flyway 스키마와 JPA 엔티티를 함께 발전시켜야 한다

`V1__baseline.sql`에는 `members`, `rooms`, `reservations`, `reviews`, `wishlists`, `notifications`까지 폭넓게 정의되어 있다. 다음 단계에서는 이 SQL에 대응하는 엔티티를 한꺼번에 모두 만들기보다, 숙소와 예약부터 먼저 구현하는 편이 안전하다.

추천 순서:

- `Member`
- `Room`
- `RoomImage`
- `Reservation`
- `ReservationStatus`

이후 위시리스트, 리뷰, 알림을 추가한다.

### 3. 예약 도메인의 핵심 규칙을 테스트로 고정해야 한다

백엔드 취업 준비생 관점에서 이 프로젝트의 가장 중요한 포트폴리오 포인트는 예약 도메인이다. 단순 CRUD보다 다음 규칙을 코드와 테스트로 보여주는 것이 좋다.

- 체크아웃 날짜는 체크인 날짜보다 뒤여야 한다.
- 숙박 일수 기준으로 총 금액을 계산해야 한다.
- 숙소 최대 인원을 초과하면 예약할 수 없다.
- 이미 예약된 날짜와 겹치면 예약할 수 없다.
- 취소된 예약은 재예약 가능 여부 정책을 명확히 해야 한다.

특히 중복 예약은 서비스 로직만으로 막기 어렵기 때문에 DB unique 제약 또는 별도 예약 날짜 테이블 전략을 함께 고려해야 한다.

### 4. API 명세를 프론트 mock과 맞춰야 한다

프론트 저장소에는 이미 `docs/api/openapi.yaml`과 MSW handler가 준비되어 있다. 백엔드는 이 명세를 그대로 구현할지, 실제 백엔드 도메인 이름에 맞춰 수정할지 빠르게 결정해야 한다.

주의할 점:

- 프론트 명세는 `rooms`라는 이름을 쓴다.
- 향후 백엔드가 `listings`를 쓰면 라우트/DTO 이름이 어긋난다.
- 한 번 어긋나면 3주차부터 프론트-백엔드 통합 비용이 급격히 커진다.

### 5. 인증은 stub 기간을 짧게 가져가야 한다

OAuth 의존성은 들어와 있지만 아직 인증 흐름은 구현되지 않았다. 초반에는 개발용 mock member를 써도 되지만, 3주차 전에는 실제 `@CurrentMember` 또는 SecurityContext 기반 현재 사용자 조회로 바꿔야 한다.

## 다음 액션 제안

- `Room` 목록/상세 API를 먼저 구현한다.
- `Reservation` 생성 API를 구현하고 날짜 검증 테스트를 작성한다.
- `ApiResponse`, `ErrorCode`, `GlobalExceptionHandler`를 먼저 완성한다.
- `docs/api/openapi.yaml`과 실제 컨트롤러 URI를 맞춘다.
- `./gradlew test`에서 기본 context load 외에 도메인 테스트가 실행되도록 만든다.

## 검증 결과

- `apps/backend`에서 `./gradlew test` 실행: 성공
- 현재 테스트 의미: Spring context load 수준
- 주요 리스크: 실제 API/도메인 구현이 아직 부족해 프론트와 통합 가능한 백엔드 표면이 작음
