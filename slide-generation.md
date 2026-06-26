# 슬라이드 생성 방법

이 저장소의 공통 최종 리뷰 슬라이드는 `common-review.md` 내용을 바탕으로 만든 편집 가능한 PowerPoint 파일이다.

## 파일 구성

- 원본 발표 원고: `common-review.md`
- PPTX 생성 스크립트: `scripts/create-common-review-slides.mjs`
- 생성 결과물: `common-review-slides.pptx`
- 생성 도구: `pptxgenjs`

## 최초 준비

Node.js가 설치되어 있어야 한다. 이후 저장소 루트에서 의존성을 설치한다.

```bash
npm install
```

## PPTX 다시 생성

```bash
npm run slides:common-review
```

명령을 실행하면 저장소 루트의 `common-review-slides.pptx`가 새로 생성된다.

## 폰트 설정

기본 폰트는 macOS 기본 한글 폰트인 `Apple SD Gothic Neo`다.

다른 폰트를 쓰고 싶으면 `PPTX_FONT_FACE` 환경변수를 지정해서 생성한다.

```bash
PPTX_FONT_FACE="Pretendard" npm run slides:common-review
```

Windows에서 생성할 경우에는 다음처럼 지정할 수 있다.

```bash
PPTX_FONT_FACE="Malgun Gothic" npm run slides:common-review
```

PowerPoint 파일은 폰트를 임베드하지 않으므로, 발표하는 컴퓨터에 해당 폰트가 설치되어 있어야 한다.

## 수정 방법

슬라이드 문구나 레이아웃을 바꾸려면 `scripts/create-common-review-slides.mjs`를 수정한 뒤 다시 생성한다.

발표 원고 자체를 바꾸려면 `common-review.md`도 함께 갱신한다. 현재 PPTX는 Markdown을 자동 파싱하는 방식이 아니라, 발표 흐름에 맞게 JS 스크립트 안에서 18장으로 재구성한 버전이다.

## 검증

생성 후 파일 무결성은 다음 명령으로 확인할 수 있다.

```bash
unzip -t common-review-slides.pptx
```

슬라이드 개수는 다음 명령으로 확인할 수 있다.

```bash
unzip -l common-review-slides.pptx | rg 'ppt/slides/slide[0-9]+.xml' | wc -l
```

현재 버전은 18장이다.
