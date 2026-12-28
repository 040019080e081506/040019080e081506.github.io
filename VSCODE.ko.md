# VS Code에서 시작하기

ZIP을 풀고 package.json과 .vscode가 들어 있는 040019080e081506.github.io 폴더를 엽니다.

## 로컬 실행

Node.js 22가 설치된 환경에서 아래 명령을 실행합니다. fnm을 쓰면 먼저 프로젝트 폴더에서 `fnm install 22`와 `fnm use 22`를 실행하세요.

```sh
npm ci
code .
```

이미 VS Code가 열려 있으면 명령 팔레트에서 **Tasks: Run Task → Install dependencies**로 설치할 수도 있습니다.
처음 설치하거나 package-lock.json이 바뀌었을 때 실행하세요. npm ci는 기존 node_modules를 다시 만듭니다.

- F5로 **Next.js 개발 서버**를 실행합니다. 브라우저가 열리지 않으면 http://127.0.0.1:3000 에 접속하세요.
- 터미널에서 직접 실행하려면 `npm run dev`를 사용하세요. F5와 동시에 실행하면 포트가 겹칩니다.
- Shift+F5로 디버깅을 종료합니다. 터미널에서 직접 실행한 경우 Ctrl+C로 종료합니다.
- 개발 서버를 종료한 뒤 Ctrl+Shift+B로 정적 사이트를 out/에 빌드합니다.

## Docker를 사용한다면

Docker를 실행하고 VS Code의 Dev Containers 확장을 설치합니다. 명령 팔레트에서 **Dev Containers: Reopen in Container**를 선택합니다. 최초 생성 시 Node 22 환경에서 npm ci가 실행됩니다. 완료되면 F5를 누르세요. 로컬과 컨테이너 사이를 전환했다면 해당 환경에서 npm ci를 다시 실행하세요.

## 수정할 파일

- 홈 소개와 Stack 배치는 src/app/page.js
- 연락처와 기술 목록은 src/data/site.js
- 별도 About 페이지는 src/app/about/page.js
- 블로그 글은 content/blog/ko 또는 content/blog/en

## GitHub Pages

ZIP에는 Git 이력과 원격 저장소 연결이 없습니다. 기존 저장소가 있다면 먼저 복제하고 변경할 파일을 반영한 뒤 VS Code 소스 제어에서 차이를 확인하세요. 저장소의 Settings → Pages에서 GitHub Actions를 선택하면 포함된 .github/workflows/nextjs.yml이 main 브랜치에 푸시할 때 사이트를 빌드하고 배포합니다.
