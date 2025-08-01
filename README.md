# 동화책 마법사 🪄

선생님들을 위한 AI 동화책 제작 플랫폼입니다. 학생들의 이름과 특성을 반영한 개인화된 동화책을 쉽고 빠르게 만들어보세요!

## ✨ 주요 기능

### 🎨 AI 동화 생성
- Gemini API를 활용한 교육적이고 창의적인 동화 자동 생성
- 학생들의 이름을 자연스럽게 동화에 포함
- 교육 목적에 맞는 긍정적인 메시지 담기

### 🖼️ AI 일러스트 생성
- 동화 내용에 맞는 아름답고 귀여운 일러스트 자동 생성
- 각 페이지별 맞춤형 이미지 프롬프트 생성

### 📱 사용자 친화적 인터페이스
- 단계별 가이드를 통한 쉬운 동화책 제작
- 실시간 미리보기 기능
- 반응형 디자인으로 모든 기기에서 사용 가능

### 📄 다양한 출력 형식
- 고품질 PDF 다운로드
- 실물책 제작 및 배송 서비스 (추후 구현 예정)

## 🚀 시작하기

### 필수 요구사항
- Node.js 18.0 이상
- npm 또는 yarn
- Gemini API 키

### 설치 및 실행

1. 저장소 클론
```bash
git clone <repository-url>
cd ai-storybook-app
```

2. 의존성 설치
```bash
npm install
```

3. 환경 변수 설정
`.env.local` 파일을 생성하고 다음 내용을 추가하세요:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

4. 개발 서버 실행
```bash
npm run dev
```

5. 브라우저에서 `http://localhost:3000` 접속

## 📖 사용법

### 1. 기본 정보 입력
- 선생님 성함, 학교명, 반 정보 입력

### 2. 학생 정보 입력
- 동화에 등장할 학생들의 이름을 쉼표로 구분하여 입력
- 특별히 강조하고 싶은 학생이 있다면 별도 메모

### 3. 동화 설정
- 동화 테마 선택 (우정, 용기, 협력 등)
- 동화 길이 설정 (짧은/보통/긴 동화)
- 대상 연령 선택 (유치원/초등학교/중학교)
- 특별 요청사항 입력 (선택사항)

### 4. 동화 생성 및 미리보기
- AI가 입력된 정보를 바탕으로 동화 생성
- 생성된 동화 미리보기 및 편집
- PDF 다운로드 또는 실물책 주문

## 🛠️ 기술 스택

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Radix UI patterns
- **AI Integration**: Google Gemini API
- **Animation**: Framer Motion
- **Icons**: Lucide React

## 📁 프로젝트 구조

```
ai-storybook-app/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API 라우트
│   │   │   └── story/         # 동화 생성 API
│   │   ├── teacher/           # 선생님 전용 페이지
│   │   │   ├── create/        # 동화책 제작
│   │   │   └── preview/       # 동화책 미리보기
│   │   └── page.tsx           # 메인 페이지
│   ├── components/            # 재사용 가능한 컴포넌트
│   │   └── ui/               # 기본 UI 컴포넌트
│   ├── lib/                  # 유틸리티 함수
│   │   ├── gemini.ts         # Gemini API 통합
│   │   └── utils.ts          # 공통 유틸리티
│   └── types/                # TypeScript 타입 정의
├── public/                   # 정적 파일
└── package.json
```

## 🎯 주요 페이지

### 메인 페이지 (`/`)
- 서비스 소개 및 기능 안내
- 가격 정책 및 예시 동화책
- 시작하기 버튼으로 동화책 제작 페이지 이동

### 동화책 제작 (`/teacher/create`)
- 4단계 가이드를 통한 동화책 제작
- 실시간 진행률 표시
- 입력 정보 검증 및 확인

### 동화책 미리보기 (`/teacher/preview`)
- 생성된 동화책 페이지별 미리보기
- 이미지 포함/제외 토글
- PDF 다운로드 및 실물책 주문

## 🔧 개발 가이드

### 새로운 기능 추가
1. `src/components/`에 새로운 컴포넌트 생성
2. `src/lib/`에 관련 유틸리티 함수 추가
3. `src/app/`에 새로운 페이지 또는 API 라우트 추가

### 스타일링
- Tailwind CSS 클래스를 사용하여 스타일링
- `src/app/globals.css`에서 커스텀 CSS 변수 및 클래스 정의
- 컴포넌트별 스타일은 해당 컴포넌트 파일에서 관리

### API 통합
- `src/lib/gemini.ts`에서 Gemini API 관련 로직 관리
- `src/app/api/`에서 새로운 API 엔드포인트 생성

## 🚧 향후 개발 계획

### 단기 계획
- [ ] 이미지 생성 API 통합 (DALL-E, Midjourney 등)
- [ ] PDF 생성 및 다운로드 기능
- [ ] 사용자 인증 시스템
- [ ] 동화책 저장 및 관리 기능

### 중기 계획
- [ ] 실물책 제작 및 배송 시스템
- [ ] 선생님 대시보드
- [ ] 동화책 템플릿 시스템
- [ ] 다국어 지원

### 장기 계획
- [ ] 학생별 개인화된 동화책
- [ ] AI 음성 내레이션
- [ ] 인터랙티브 동화책
- [ ] 교육 분석 및 리포트

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 문의

프로젝트에 대한 문의사항이나 제안사항이 있으시면 언제든 연락주세요!

- 이메일: support@storybook.ai
- 전화: 02-1234-5678
- 운영시간: 평일 9AM-6PM

---

**동화책 마법사**와 함께 학생들에게 특별한 동화책을 선물해보세요! 🎁
