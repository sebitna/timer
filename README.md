# CyberTimer — sebitna

사이버펑크 스타일의 실시간 디지털 시계 웹앱입니다. 이중 원형 세그먼트 링과 네온 핑크 글로우 UI로 현재 시간을 표시합니다.

## 주요 기능

- **실시간 시계** — `HH:MM` 형식으로 현재 시간 표시
- **이중 진행 링**
  - 바깥 링(60세그먼트): 초(seconds) 진행
  - 안쪽 링(60세그먼트): 분(minutes) 진행
- **브랜드 로고** — 시계 중앙 하단에 `sebitna` 표시
- **핑크 네온 테마** — 텍스트, 세그먼트, 배경 글로우를 핑크(`#ff80df`) 계열로 통일
- **사이버펑크 효과** — 네온 글로우, 렌즈 플레어, 미세 텍스트 깜빡임
- **반응형 레이아웃** — 화면 크기 변경 시 세그먼트 링 자동 재배치

## 기술 스택

| 구분 | 기술 |
|------|------|
| 마크업 | HTML5 |
| 스타일 | CSS3 (CSS Variables, Flexbox, Animation) |
| 로직 | Vanilla JavaScript |
| 폰트 | [Orbitron](https://fonts.google.com/specimen/Orbitron), [Share Tech Mono](https://fonts.google.com/specimen/Share+Tech+Mono) |

## 프로젝트 구조

```
cybertimer/
├── index.html   # 시계 UI 구조
├── style.css    # 핑크 네온 스타일 및 애니메이션
├── script.js    # 세그먼트 링 생성, 시계 갱신 로직
└── README.md
```

## 실행 방법

### 1. 파일 직접 열기

`index.html`을 브라우저에서 더블클릭하여 실행합니다.

### 2. 로컬 서버 (권장)

```powershell
cd cybertimer
python -m http.server 3456
```

브라우저에서 [http://localhost:3456](http://localhost:3456) 으로 접속합니다.

> PowerShell에서는 `&&` 대신 `;`로 명령을 연결해야 합니다.

## 개발 히스토리 및 오류 수정

### 1. 초기 사이버펑크 시계 (시안/청록)

- 이중 세그먼트 링 + 중앙 디지털 시계 UI 구현
- 바깥 링: 초, 안쪽 링: 분 진행 표시

### 2. 빈티지 알람 시계 스타일 시도

- CSS로 Ruhla/GDR 스타일 트윈벨 알람 시계 재현 시도
- **문제:** 숫자·눈금 배치가 원형 좌표와 맞지 않아 위치가 어긋남

### 3. 숫자·눈금 배치 수정

- **원인:** CSS `transform`과 고정 `margin` 값이 충돌하여 숫자 위치가 틀어짐
- **수정:** 시계판 중심 기준 원형 좌표(trigonometry)로 숫자 위치 계산
- **수정:** 눈금을 SVG `line` 요소로 변경하여 바깥 가장자리에 방사형으로 정확히 배치
- **수정:** `translate(-50%, -50%)`만 사용해 숫자 중앙 정렬

### 4. 배경 이미지 방식

- 업로드한 빈티지 시계 이미지를 배경으로 사용
- 시침·분침·초침과 `sebitna` 로고만 오버레이하는 방식으로 전환

### 5. 최종 — 핑크 사이버펑크 시계 (현재 버전)

- 참고 이미지 기반 사이버펑크 UI로 복귀
- 전체 색상을 **핑크 네온**으로 변경
- 중앙 로고를 **`sebitna`** 로 적용
- 세그먼트 링 반응형 재배치(`resize` 이벤트) 추가

### 6. 로컬 서버 실행 오류

- **원인:** PowerShell에서 `cd ... && python ...` 구문 사용 (`&&` 미지원)
- **수정:** `Set-Location ...; python -m http.server 3456` 형식으로 변경

## 라이선스

MIT
