# 블로그 편집

## Work Studio

앱 메뉴에서 **Work Studio → blog**를 선택합니다. 터미널에서는 `dwwork blog`로 같은 메뉴를 엽니다.

- **Open Locally**로 Git 저장소를 VS Code에서 엽니다. Docker와 Attach는 필요 없습니다.
- **New Draft**에서 `ko` 또는 `en`을 선택하고 `real-analysis`처럼 소문자, 숫자, 하이픈으로 글 주소를 입력합니다. 생성된 Markdown 파일이 VS Code에 열립니다.
- **Edit Post**에서 초안이나 기존 글을 골라 편집합니다.
- **Start Preview**를 선택하면 개발 서버와 [블로그 미리보기](http://127.0.0.1:3000/blog/)가 열립니다. 이미 실행 중일 때는 **Open Preview**를 사용합니다. 서버 터미널에서 Ctrl+C로 종료합니다.
- **Local Shell**은 저장소에서 Node.js 22와 npm을 사용할 수 있는 터미널을 엽니다.
- **Check & Build**는 ESLint, 정적 빌드, 링크와 수식 검사를 실행합니다.
- **Install Dependencies**는 서버를 멈춘 뒤 의존성을 다시 설치할 때 사용합니다. `npm ci`가 기존 node_modules를 교체합니다.

## VS Code 단축키

- F5로 로컬 개발 서버를 시작하고 Shift+F5로 종료합니다. 3000번 포트에 이미 서버가 있으면 브라우저에서 해당 서버를 사용합니다.
- Ctrl+Shift+P → **Tasks: Run Task** → **Blog: New Draft** 또는 **Blog: Mark Ready**를 선택합니다.
- Ctrl+Shift+B로 검사와 빌드를 실행합니다. 결과는 `out/`에 생성됩니다.

## 초안에서 공개까지

예를 들어 `content/blog/ko/real-analysis.draft.md`의 상단에 제목, 요약과 태그를 작성하고 본문을 저장합니다.

```markdown
---
title: "실해석학 노트"
date: "2026-12-29"
lang: ko
summary: "수열의 수렴 정의를 정리합니다."
tags: [Math, Analysis]
status: draft
---

수열 $a_n$이 $L$로 수렴한다고 하자.
```

개발 서버에서 **DRAFT** 표시와 수식을 확인합니다. 저장한 Markdown 내용이 바로 보이지 않으면 페이지를 새로 고칩니다.
`*.draft.md`는 Git과 정적 빌드에서 제외되므로 다른 기기에 자동으로 백업되지 않습니다. 일반 `.md` 파일은 상태가 draft여도 Git에 추가할 수 있습니다.

글이 완성되면 파일을 저장하고 **Blog: Mark Ready**에 같은 언어와 글 주소를 입력합니다.
기존 초안은 `real-analysis.md`로 바뀌고 상태는 `published`가 됩니다. 터미널에서도 같은 작업을 할 수 있습니다.

```sh
npm run post:ready -- ko real-analysis
npm run check
```

이 단계까지는 로컬 작업입니다. VS Code 소스 제어에서 새 파일과 변경 내용을 확인하고 커밋합니다. main에 푸시하면 GitHub Actions가 GitHub Pages에 배포합니다.

## 다른 PC에서 시작하기

Git 저장소를 복제하고 `package.json`이 있는 폴더를 엽니다. Node.js 22 환경에서 처음 한 번 `npm ci`를 실행합니다.
fnm을 쓴다면 `fnm install 22`, `fnm use 22`로 환경을 준비할 수 있습니다. Work Studio는 이 PC에 설치된 로컬 도구입니다.

## 자주 고치는 파일

- 홈 소개와 Stack 배치 — `src/app/page.js`
- 연락처와 기술 목록 — `src/data/site.js`
- About 페이지 — `src/app/about/page.js`
- 글 목록과 상세 화면 — `src/app/blog/`, `src/components/BlogListClient.js`
- 글 원본 — `content/blog/ko/`, `content/blog/en/`
