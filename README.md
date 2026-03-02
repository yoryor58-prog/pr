# AI 개인 브랜딩 랜딩 페이지

AI 활용이 막막한 직장인을 위한 실무형 AI 협업 랜딩 페이지입니다.  
HTML, CSS, JavaScript만으로 구현된 모바일 우선 단일 페이지이며, 밝은 파스텔 톤의 UI로 제작되었습니다.

## 주요 콘텐츠

- **히어로**: "AI로 일하는 방식을 바꾸는 실무형 파트너" 메시지 및 핵심 가치
- **주제 3가지**: AI 워크 스마트, No-code/Low-code 업무 자동화, 데이터 분석·시각화
- **공감 섹션**: "이런 고민이 있다면" 리스트
- **커피챗 CTA**: 구글 폼 링크로 신청 유도

## 실행 방법

```bash
npm start
```

브라우저에서 **http://localhost:8000** 으로 접속합니다.

> `npx serve`를 사용하므로 Node.js가 필요합니다. 최초 실행 시 `serve` 패키지를 자동으로 받아옵니다.

## 프로젝트 구조

```
pr/
├── index.html    # 페이지 마크업 및 콘텐츠
├── styles.css    # 스타일 (모바일 우선, 반응형)
├── script.js     # 스무스 스크롤, 스크롤 페이드 인
├── package.json  # npm start 스크립트 (serve -p 8000)
└── README.md
```

## 커스터마이징

| 항목 | 위치 |
|------|------|
| 브랜드/이름 | `index.html` — `.brand-name`, `<title>`, 푸터 `© Your Name` |
| 커피챗 링크 | `index.html` — "구글 폼으로 신청하기" 버튼의 `href` |
| 연락처 | `index.html` — 푸터 `your.email@example.com` |

## 기술 스택

- **HTML5** — 시맨틱 마크업
- **CSS3** — CSS 변수, Flexbox/Grid, 미디어 쿼리, Intersection Observer 연동용 클래스
- **JavaScript (Vanilla)** — 부드러운 스크롤, 스크롤 시 섹션 페이드 인

## 브라우저 지원

- 모던 브라우저 (Chrome, Firefox, Safari, Edge)
- 모바일 뷰포트 기준 320px 이상 대응
