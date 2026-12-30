# 콘텐츠 구조

**상태:** 제안 — SolutionAMA 저장소 구조와 대조해 검증 필요

## 1. 기본 콘텐츠 단위로서의 문서

콘텐츠 항목은 일반적으로 개별 Markdown 파일로 저장합니다. 저장소 경로는 대상 사이트의 URL 규칙에 따라 공개 URL과 연결됩니다.

예시 구조:

```text
docs/
└── community/
    ├── index.md
    ├── announcements/
    │   ├── index.md
    │   ├── welcome.md
    │   └── site-update.md
    ├── questions/
    │   ├── index.md
    │   └── markdown-question.md
    └── guides/
        ├── index.md
        └── getting-started.md
```

위 구조는 설명을 위한 예시이며, 실제 저장소에 적용하기로 승인된 변경 사항은 아닙니다.

## 2. URL 매핑

MkDocs에서 사용할 수 있는 경로 매핑의 예시는 다음과 같습니다.

| 원본 파일 | URL 예시 |
| --- | --- |
| community/announcements/welcome.md | /community/announcements/welcome/ |
| community/questions/markdown-question.md | /community/questions/markdown-question/ |
| community/guides/getting-started.md | /community/guides/getting-started/ |

실제 URL 동작은 사이트의 MkDocs 설정에 따라 달라지므로 테스트가 필요합니다.

## 3. 메타데이터

제목, 설명, 태그, 날짜 및 초안 상태를 위해 Front Matter 형식을 사용할 수 있습니다.

검토용 예시:

```yaml
---
title: "Getting Started"
description: "An introduction to the documentation site."
tags:
  - guide
  - introduction
---
```

정확한 필드, 날짜의 의미, 지원 값 및 초안 처리 방식은 아직 결정되지 않았습니다.

## 4. 카테고리와 컬렉션

폴더를 카테고리 또는 컬렉션으로 사용할 수 있습니다. index.md는 랜딩 페이지 역할을 하며 하위 문서로 연결할 수 있습니다.

모든 폴더가 공개 카테고리라고 가정해서는 안 됩니다. 언어 구분이나 자산 보관을 위해 사용하는 폴더도 있을 수 있습니다.

## 5. 문서 작업

권한 및 충돌 검사를 전제로 편집기는 문서 생성, 조회, 수정, 삭제, 이름 변경 및 이동을 지원해야 합니다. 파일 이동이나 이름 변경은 공개 URL을 바꿀 수 있습니다. 애플리케이션은 사용자에게 이를 알리고 지원되는 경우 리디렉션 관리 절차를 제공해야 합니다.

## 6. 콘텐츠 유형과 상호작용

문서 기반 콘텐츠는 공지, 가이드, FAQ, 참고 페이지 및 정적 지식 문서에 적합합니다.

실시간 댓글, 좋아요, 사용자별 제출, 검토 대기열 및 실시간 토론은 트랜잭션 상태가 필요합니다. 이런 기능을 일반 Markdown 파일로 흉내 내기보다는 별도 서비스 또는 데이터베이스 기반 구성 요소로 처리해야 합니다.

## 7. 자산

이미지, 오디오, 비디오 및 다운로드 파일에는 명시적인 저장 규칙이 필요합니다. 큰 바이너리 파일은 Git 저장소의 크기를 늘리고 이력 관리 비용을 높일 수 있습니다. 각 사이트 저장소에 포함할 자산과 별도 저장소 또는 호스팅을 사용할 자산을 구분해야 합니다.
