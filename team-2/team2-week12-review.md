# Team 2 백엔드 리뷰

리뷰 기준 시점: 2026-06-15, `develop` 브랜치 `a7fffed`

## 현재 상태 요약

백엔드는 숙소 등록/관리, 예약 생성, 위시리스트 CRUD, 주소/지도 API, 공통 응답과 전역 예외 처리까지 실제 도메인 코드가 빠르게 쌓여 있다. 테스트도 단순 context load에 머물지 않고 서비스, repository, entity 테스트가 작성되어 있어 좋은 방향이다.

다만 `./gradlew test` 실행 결과 100개 테스트 중 6개가 실패했다. 현재 가장 먼저 해결해야 할 일은 기능 추가가 아니라 깨진 테스트를 다시 녹색으로 만드는 것이다.

## 잘한 점

- 도메인 패키지가 `listing`, `reservation`, `wishlist`, `member`, `global`로 나뉘어 있어 구조 파악이 쉽다.
- `ApiResponse`, `BusinessException`, `ErrorCode`, `GlobalExceptionHandler`를 통해 공통 오류 응답을 구성한 점이 좋다.
- `@CurrentMember`와 `HandlerMethodArgumentResolver`를 도입해 컨트롤러에서 현재 사용자 정보를 깔끔하게 받으려는 방향이 좋다.
- 예약 생성에서 날짜별 `ReservationDate`를 따로 저장하고, DB unique 제약으로 중복 예약을 막으려는 접근이 좋다.
- 호스트 숙소 관리에서 소유자 검증, 승인 상태 검증, 활성/비활성 상태 변경을 서비스 계층에 둔 점이 좋다.
- Kakao reverse geocoding과 지역 코드 매핑을 서비스로 분리한 점은 실제 서비스 확장성을 고려한 설계다.
- 테스트 수가 많고, repository/entity/service 단위로 나누려는 시도가 좋다.

## 반드시 고쳐야 할 점

### 1. 현재 백엔드 테스트가 실패한다

실행 결과:

- `./gradlew test`: 실패
- 전체 100개 테스트 중 6개 실패
- 실패 영역: context load, 예약 날짜 중복 제약, 예약 서비스 테스트

실패 원인 1: `cors.allowed-origins` 프로퍼티 누락

`WebConfig`에서 `@Value("${cors.allowed-origins}")`를 요구하지만 테스트 프로퍼티에는 해당 값이 없다. 그래서 `AirdndApplicationTests.contextLoads()`가 ApplicationContext 로딩 단계에서 실패한다.

해결 방법:

- `src/test/resources/application.yml`에 `cors.allowed-origins: http://localhost:5173` 같은 기본값 추가
- 또는 `@Value("${cors.allowed-origins:http://localhost:5173}")`처럼 기본값 지정
- 더 좋은 방법은 `@ConfigurationProperties`로 CORS 설정을 타입 안전하게 분리

실패 원인 2: Flyway 제약과 JPA 테스트 스키마가 다르다

`V20260609162357__create_reservation_table.sql`에는 `reservation_date(listing_id, stay_date)` unique key가 있다. 하지만 `ReservationDate` 엔티티에는 같은 unique 제약이 없다. 테스트에서는 `ddl-auto=create-drop`로 Hibernate가 테이블을 만들기 때문에 Flyway의 unique key가 적용되지 않는다.

해결 방법:

- `ReservationDate` 엔티티에 `@Table(uniqueConstraints = ...)` 추가
- 또는 repository 테스트에서 Flyway migration 기반 schema를 사용하도록 전환
- 추천은 둘 다다. 운영 DB 제약과 JPA 모델이 같은 사실을 표현해야 한다.

### 2. 예약 서비스 테스트 fixture가 승인 상태를 반영하지 못한다

`ReservationService.createReservation()`은 `listing.isApproved()`를 검사한다. 그런데 테스트 fixture의 `Listing.builder()` 기본 상태는 `PENDING`이다. 그래서 유효한 예약 생성 테스트가 `LISTING_NOT_APPROVED`로 실패한다.

해결 방법:

- 테스트 fixture에서 승인된 숙소를 만들 수 있는 helper를 둔다.
- 예: `approvedListing()` 또는 테스트에서 `listing.activate()` 호출
- 승인 전 숙소 예약 실패 테스트는 별도로 유지한다.

### 3. 실제 인증 구현 전 stub 범위를 명확히 해야 한다

`AuthUtils.getCurrentMember()`는 현재 1번 회원을 조회하는 stub이고, `LoginArgumentResolver`도 `new CurrentMemberInfo(1L)`을 반환한다. 개발 초기에는 괜찮지만, 이 상태가 오래가면 권한 테스트가 실제 보안을 검증하지 못한다.

다음 단계:

- SecurityContext 기반 현재 사용자 조회로 교체
- 테스트에서는 `@WithMockUser` 또는 커스텀 test annotation 사용
- host/guest/admin role 검증을 API 테스트에 추가

### 4. 에러 코드 선택을 더 구체화해야 한다

`ListingService.findById()`에서 숙소가 없을 때 `INTERNAL_SERVER_ERROR`를 던진다. 클라이언트 입장에서는 500이 아니라 404 성격의 `LISTING_NOT_FOUND`가 맞다.

취업 준비생 포트폴리오 관점에서는 이런 오류 코드 정확성이 중요하다. "예외를 처리했다"보다 "도메인 실패를 HTTP 의미에 맞게 모델링했다"가 더 좋은 평가를 받는다.

### 5. 위시리스트 서비스의 읽기 메서드에도 트랜잭션을 명시하는 것이 좋다

`WishlistService`에는 쓰기 메서드에 `@Transactional`이 붙어 있지만 조회 메서드에는 없다. QueryDSL/Projection 중심이면 당장 문제가 없을 수 있으나, 서비스 계층 정책으로 읽기는 `@Transactional(readOnly = true)`를 붙이는 편이 일관적이다.

## 다음 액션 제안

1. 실패 테스트 6개를 먼저 모두 통과시킨다.
2. `ReservationDate` unique 제약을 엔티티와 테스트 스키마에 반영한다.
3. 예약 테스트 fixture를 승인 숙소 기준으로 고친다.
4. CORS 테스트 기본 프로퍼티를 추가한다.
5. stub 인증을 실제 인증 흐름으로 교체할 이슈를 만든다.
6. 숙소 조회/검색 API와 프론트 OpenAPI 클라이언트 계약을 맞춘다.

## 검증 결과

- `apps/backend`에서 `./gradlew test` 실행: 실패
- 실패 요약: 100 tests completed, 6 failed
- 주요 실패 원인:
  - `cors.allowed-origins` 프로퍼티 누락
  - `reservation_date` unique 제약이 Hibernate test schema에 반영되지 않음
  - 예약 테스트 fixture가 승인 상태 숙소를 만들지 않음
