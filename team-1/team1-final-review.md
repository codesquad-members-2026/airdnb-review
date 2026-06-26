# Team 1 최종 리뷰

리뷰 기준 시점: 2026-06-26  
리뷰 기준 브랜치: `feat-edit` `c790cdc`  

주의: 원격 저장소에는 `dev` 브랜치가 없고, 기본 브랜치인 `develop`은 2026-06-02 `7e30bf2`에서 멈춰 있다. 실제 최신 산출물은 `feat-edit`에 쌓여 있으므로 이 문서는 `feat-edit` 기준으로 다시 작성했다. 다만 최종 산출물이 기본 개발 브랜치로 병합되지 않은 점은 협업/릴리스 관점에서 큰 리스크다.

## 현재 상태 요약

중간 리뷰 시점의 Team 1은 백엔드 구현이 거의 없는 상태였지만, `feat-edit` 기준으로 보면 프로젝트가 상당히 많이 진행되었다. 백엔드는 인증, 숙소 검색/상세/호스트 관리, 예약, 결제, 위시리스트, 리뷰, 알림, S3 presigned URL, 성능 개선 문서까지 포함하고 있다. 프론트엔드도 홈, 검색/지도, 상세, 예약/결제, 예약 목록, 호스트, 관리자, 위시리스트, 알림 화면을 갖추고 있고 테스트 파일도 추가되어 있다.

특히 예약-결제 동시성, 결제 외부 호출과 DB 락 분리, 공간 검색 성능 분석은 단순 CRUD 프로젝트를 넘어선 좋은 학습 흔적이다. 다만 백엔드 전체 테스트는 아직 실패하며, 최신 브랜치가 `develop`에 병합되지 않은 상태라 "누구나 기본 브랜치에서 재현 가능한 최종 결과물"이라고 보기는 어렵다.

## 검증 결과

- `apps/backend`에서 `./gradlew test`: 실패
- 실패 요약: 51 tests completed, 1 failed
- 실패 테스트: `AirDndApplicationTests.contextLoads`
- 실패 원인: H2 테스트 환경에서 Flyway `V9__add_rooms_spatial.sql` 실행 중 `POINT` 타입을 알 수 없어 ApplicationContext 로딩 실패
- `apps/frontend`에서 `npm ci`: 성공
- `apps/frontend`에서 `npm run build`: 성공
- `apps/frontend`에서 `npm test -- --run`: 성공, 11 files / 31 tests passed

## 잘한 점

- 중간 이후 기능 구현량이 크게 늘었다. 숙소, 예약, 결제, 위시리스트, 리뷰, 알림까지 서비스 도메인 대부분을 실제 코드로 밀어 올렸다.
- 예약/결제 도메인에서 동시성 문제를 깊게 다룬 점이 좋다. `PaymentLockContentionIntegrationTest`, `ReservationConcurrencyIntegrationTest`, `ReservationCaptureRevalidationIntegrationTest`처럼 실제 위험 지점을 테스트로 잡으려는 태도가 좋다.
- 결제 capture 과정에서 외부 PayPal 호출을 DB 락 밖으로 분리한 설계 개선은 인상적이다. "락을 잡고 외부 API를 기다리면 어떤 장애가 나는지"를 측정하고, 짧은 트랜잭션으로 쪼개는 방향까지 정리한 점은 포트폴리오에서 강하게 설명할 수 있다.
- 숙소 검색 성능 분석 문서가 매우 좋다. `LIKE '%keyword%'`, `ORDER BY id LIMIT`, 2차원 공간 검색과 B-tree 한계, MySQL spatial index와 SRID, Hibernate function 등록까지 실제 병목을 단계별로 추적한 점이 훌륭하다.
- 프론트엔드는 `npm run build`와 `vitest`가 통과한다. 마지막 날 기준으로 화면 코드가 최소한 타입/번들 단계에서 재현되는 것은 큰 장점이다.
- 프론트 테스트가 날짜 유틸을 넘어 auth 접근 제어, host form, map UI, HTTP client까지 넓어진 점이 좋다.

## 반드시 보완할 점

### 1. 최신 작업을 기본 개발 브랜치로 모으지 못했다

가장 큰 문제는 기능 완성도가 아니라 브랜칭 전략이다. `origin/develop`은 6월 2일 이후 업데이트되지 않았고, 최신 작업은 `feat-edit`, `feat-s3`, `feat-notification`, `feat-integration-v2` 등 여러 브랜치에 흩어져 있다.

프로젝트 최종일 기준으로 리뷰어, 동료, 배포 환경은 보통 기본 브랜치를 본다. 실제 최신 산출물이 feature 브랜치에만 있으면 "구현은 했지만 제품으로 닫지 못한 상태"로 평가된다.

다음에는 최소한 다음 원칙을 지키는 것이 좋다.

- 매일 또는 기능 완료 시 `develop`으로 PR merge
- 최종 발표 전 `develop` 기준으로 빌드/테스트 확인
- 미병합 feature 브랜치는 README의 알려진 이슈에 명시
- 최종 제출 브랜치를 팀 내부에서 하나로 고정

### 2. 백엔드 테스트 실패를 최우선으로 고쳐야 한다

현재 `feat-edit` 백엔드는 기능 테스트 대부분이 돌지만 최종 `./gradlew test`가 실패한다. 실패 원인은 H2가 `POINT` 타입을 지원하지 않는데 Flyway migration이 spatial column을 적용하려고 하기 때문이다.

해결 선택지는 다음 중 하나다.

- 테스트도 MySQL Testcontainers 기반으로 통일한다.
- H2 테스트에서는 spatial migration을 분리하거나 테스트 전용 schema 전략을 둔다.
- context load 테스트에서 Flyway/H2 조합이 깨지지 않도록 profile별 migration location을 분리한다.

공간 검색은 MySQL 전용 기능에 가깝기 때문에, 이 프로젝트에서는 Testcontainers MySQL로 테스트 환경을 통일하는 편이 가장 설명력이 좋다.

### 3. 성능 최적화의 outstanding 항목을 코드 이슈로 남겨야 한다

검색 성능 문서에는 `FORCE INDEX (idx_rooms_location)`를 native query로 검토해야 한다는 outstanding 항목이 남아 있다. 문서 자체는 훌륭하지만, 최종 산출물에서는 남은 리스크가 이슈/README/테스트 중 하나로 연결되어 있어야 한다.

권장 정리:

- "해결 완료"와 "남은 의사결정"을 README에 분리
- 느린 해외 sparse bbox 재현 요청 URL을 테스트/문서에 고정
- `ANALYZE TABLE`로 해결 가능한지, native query hint가 필요한지 결론 내리기

### 4. 결제/예약 상태 전이 문서를 더 명확히 해야 한다

현재 결제 쪽은 `PENDING`, `CAPTURING`, `CAPTURED`, `FAILED`, 환불 필요 상태 등 복구 흐름이 복잡하다. 코드와 테스트는 많이 좋아졌지만, 최종 리뷰어가 이해하려면 상태 전이표가 필요하다.

README나 docs에 다음을 추가하면 좋다.

- 예약 상태와 결제 상태의 관계
- 사용자가 결제 창을 닫은 경우
- PayPal capture 성공 후 서버가 죽은 경우
- 결제는 됐지만 예약 확정이 실패한 경우
- 스위퍼가 복구하는 범위와 한계

### 5. 프론트 번들 크기와 E2E 검증은 남아 있다

프론트 빌드는 통과하지만 Vite가 500KB 이상 chunk 경고를 낸다. 치명적 문제는 아니지만, 지도/결제/관리자 화면을 route 단위 lazy loading으로 나누면 초기 로딩 품질을 더 좋게 만들 수 있다.

또 `playwright` 설정은 있지만 이번 검증에서는 E2E를 돌리지 않았다. 핵심 시연 흐름인 검색-상세-예약-결제-내 예약 확인은 브라우저 E2E로 하나만 있어도 최종 안정감이 크게 올라간다.

## 최종 평가

Team 1은 `develop`만 보면 실패한 프로젝트처럼 보이지만, `feat-edit` 기준으로 보면 백엔드 난도가 높은 문제를 꽤 깊게 파고든 팀이다. 특히 예약/결제 동시성과 검색 성능 분석은 취업 준비생 포트폴리오 관점에서 강한 장점이다.

다만 마지막 날 기준으로는 "최신 브랜치가 따로 있고, 백엔드 전체 테스트가 실패한다"는 두 문제가 매우 크다. 기능을 많이 만든 것과 별개로, 최종 산출물은 기본 브랜치에서 재현 가능해야 한다. 남은 시간에는 기능 추가보다 `feat-edit`을 최종 브랜치로 명시하거나 `develop`에 병합하고, `./gradlew test`를 녹색으로 만드는 데 집중하는 것이 맞다.

