# 재물운 분석 서비스 — 배포 가이드

## 📁 파일 구조
```
wealth-fortune-vercel/
├── index.html              # 메인 페이지
├── vercel.json             # Vercel 설정
├── api/
│   ├── fortune.js          # Claude API 프록시 (API 키 보호)
│   └── payment/
│       └── success.js      # 토스페이먼츠 결제 검증
└── README.md
```

---

## 🚀 Vercel 배포 (5분)

### 1단계 — Vercel 가입 & 프로젝트 생성
1. [vercel.com](https://vercel.com) 접속 → GitHub로 가입
2. "New Project" → 이 폴더를 GitHub에 올린 후 Import
   - GitHub 없으면 Vercel CLI 사용: `npm i -g vercel && vercel`

### 2단계 — 환경변수 설정 (Vercel Dashboard)
Settings → Environment Variables 에서 추가:

| Key | Value |
|-----|-------|
| `ANTHROPIC_API_KEY` | `sk-ant-api03-...` |
| `TOSS_SECRET_KEY` | `test_sk_...` (테스트) 또는 `live_sk_...` (라이브) |

### 3단계 — 배포
환경변수 저장 후 "Redeploy" 클릭 → 완료!

---

## 💳 토스페이먼츠 연동

### 계정 생성
1. [developers.tosspayments.com](https://developers.tosspayments.com) 가입
2. 테스트 키 발급: Dashboard → 개발 → API 키

### index.html 수정
```js
const CONFIG = {
  TOSS_CLIENT_KEY: 'test_ck_여기에_클라이언트키',  // 공개 키 (노출 OK)
  KAKAO_APP_KEY:   'YOUR_KAKAO_APP_KEY',
  API_ENDPOINT:    '/api/fortune',
};
```

### 실제 결제 전환
- 테스트 완료 후 Vercel 환경변수의 `TOSS_SECRET_KEY`를 `live_sk_...`로 교체
- `index.html`의 `TOSS_CLIENT_KEY`도 `live_ck_...`로 교체

---

## 💬 카카오 공유 연동

1. [developers.kakao.com](https://developers.kakao.com) → 내 애플리케이션 → 앱 만들기
2. 플랫폼 → Web 사이트 도메인 등록 (예: `https://your-app.vercel.app`)
3. `index.html`의 `KAKAO_APP_KEY`에 JavaScript 앱 키 입력

---

## 🔑 API 키 보안 원칙

| 키 종류 | 위치 | 이유 |
|---------|------|------|
| `ANTHROPIC_API_KEY` | Vercel 환경변수만 | 절대 클라이언트 노출 금지 |
| `TOSS_SECRET_KEY` | Vercel 환경변수만 | 절대 클라이언트 노출 금지 |
| `TOSS_CLIENT_KEY` | index.html (공개 OK) | 공개용 클라이언트 키 |
| `KAKAO_APP_KEY` | index.html (공개 OK) | JavaScript 키는 공개 허용 |

---

## 💰 예상 비용

| 항목 | 비용 |
|------|------|
| Vercel 호스팅 | 무료 (Hobby 플랜) |
| Claude Haiku API | 약 1~2원 / 분석 1건 |
| 토스페이먼츠 수수료 | 결제액의 3.3% |
| **4,900원 결제 시 순수익** | **약 4,738원** |

---

## 📈 수익화 체크리스트

- [ ] Vercel 배포 완료
- [ ] Claude API 키 환경변수 등록
- [ ] 토스페이먼츠 계정 생성 및 키 등록
- [ ] 카카오 공유 앱키 등록
- [ ] 테스트 결제 확인
- [ ] 실제 키로 전환 (라이브 서비스)
- [ ] 인스타그램/카카오 홍보 시작
