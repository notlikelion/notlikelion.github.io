# Cloud & DevOps Portfolio

SolidJS 2 + TypeScript + Vite로 구성한 정적 포트폴리오입니다.

## 개발

```bash
npm install
npm run dev
```

## 타입 검사 및 빌드

```bash
npm run build
npm run preview
```

빌드 결과물은 `dist/`에 생성됩니다.

## GitHub Pages 배포

`.github/workflows/dist.yml`이 `main` 브랜치 push 또는 수동 실행 시 앱을 빌드하고 `dist/`를 GitHub Pages에 배포합니다.

저장소의 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 설정해야 합니다.

배포는 GitHub Pages 공식 artifact 기반 액션을 사용하며, workflow에 필요한 최소 권한(`pages: write`, `id-token: write`)만 배포 job에 부여합니다.
