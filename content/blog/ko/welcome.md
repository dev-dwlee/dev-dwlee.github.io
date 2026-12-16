---
title: "하나로 통합된 연구·수학·블로그 아카이브 시작하기"
date: "2026-12-16"
lang: "ko"
summary: "흩어져 있던 포트폴리오, 수학 노트, 연구 기록과 한·영 블로그를 단일 Next.js 16 정적 아키텍처로 통합했습니다."
tags:
  - "Architecture"
  - "Math"
  - "Workflow"
translationSlug: "welcome"
status: "published"
---

흩어져 운영되던 개인 포트폴리오(`/`), 수학 노트(`/math/`), 연구 논문 정리(`/research/`), 소프트웨어 목록(`/projects/`)을 하나의 저장소와 단일 빌드 파이프라인으로 통합했습니다.

## 왜 하나의 아키텍처로 합쳤는가

1. **콘텐츠 중심 분리**: React 레이아웃 코드와 마크다운 글을 분리해 `content/blog/ko/` 또는 `content/blog/en/`에 `.md` 파일만 추가하면 자동으로 정적 페이지가 생성됩니다.
2. **수식 일관성**: `remark-math`와 `rehype-katex`를 통해 빌드 시점에 KaTeX HTML이 생성되므로 브라우저 지연 없이 수식이 렌더링됩니다.

예시로 정보기하(Information Geometry)에서 매개변수 공간의 국소 곡률과 식별 가능성을 측정하는 Fisher 정보 행렬은 다음과 같이 표현됩니다.

$$
I_{ij}(\theta) = \mathbb{E}_{X \sim p(\cdot;\theta)} \left[ \frac{\partial \log p(X;\theta)}{\partial \theta_i} \frac{\partial \log p(X;\theta)}{\partial \theta_j} \right]
$$

앞으로 한국어와 영어 글을 쌍(`translationSlug`)으로 차근차근 기록해 나갈 예정입니다.
