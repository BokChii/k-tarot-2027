# K-Tarot 2027 — 신년 3장 타로 리딩

메이저 아르카나 22장으로 과거·현재·2027년을 읽는 **무료 단일 페이지 웹툴**입니다. 서버·빌드 없이 정적 파일만으로 동작해 GitHub Pages에서 0원으로 운영됩니다.

- (배포 후) 라이브: https://bokchii.github.io/k-tarot-2027/
- 저장소(예정): https://github.com/BokChii/k-tarot-2027
- 디자인: 에디토리얼 아이보리×잉크(인쇄물 감도) · 모바일 390px 대응
- 연결: [K-Saju Oracle](https://bokchii.github.io/k-saju-oracle/) · [Year Reset Card 2027](https://bokchii.github.io/year-reset-card-2027/)

## 기능

- **한국어(KO) / English(EN) 실시간 전환** — 카드명·키워드·해석·공유 카드까지 모두 전환, 선택 언어는 `localStorage`에 저장
- **메이저 아르카나 22장 (0 바보 ~ XXI 세계)**
  - 카드별 정방향/역방향 해석 문구(한/영 각각 2문장) + 방향별 키워드 3개 + 에피테트
  - 22장 전용 라인 아트(SVG) — 외부 이미지 없이 코드로 그림
- **3장 스프레드** — 과거 · 현재 · 2027
  - 질문 입력(선택, 80자) → `카드를 섞고 세 장 뽑기` → 셔플 애니메이션 → 카드 3장 딜링
  - 카드를 누르면 **3D 카드 뒤집기 애니메이션**, 정방향/역방향(일러스트 180° 회전 + 배지)
  - `세 장 모두 뒤집기` · `다시 섞기` · `질문 바꾸기`
  - 세 장을 모두 뒤집으면 해석 섹션이 나타남: 위치별 리딩 + `세 장을 잇는 한 줄`(카드 키워드·조사 처리) + 역방향 장수별 한 줄 조언
- **공유 카드 PNG (1080×1350)** — 인스타 스토리/피드용. 질문·세 카드(일러스트·방향)·한 줄 요약·날짜 스탬프·워터마크·URL을 캔버스로 렌더링, `PNG 카드 저장`
- **텍스트 복사 / Web Share** — 리딩 전체를 텍스트로 복사하거나 네이티브 공유
- **후원 링크 슬롯** — `app.js`의 `CONFIG.supportUrl`에 링크를 넣으면 하단 버튼이 활성화(비어 있으면 "후원 링크 준비 중")
- **교차 링크** — 상단·하단에서 K-Saju Oracle, Year Reset Card 2027로 이동 (`CONFIG.links`)
- 접근성: 키보드 포커스 링, `aria-label`, `prefers-reduced-motion` 대응, 입력값은 서버로 전송하지 않음

## 파일 구조

```
index.html      페이지 마크업 (KR/EN data-i18n · OG 메타)
styles.css      에디토리얼 아이보리/잉크 테마 · 카드 3D 플립 · 반응형
tarot-data.js   22장 데이터(해석·키워드) + SVG 라인 아트
app.js          스프레드/뒤집기/i18n/캔버스 공유 카드/저장·복사·공유
favicon.svg     파비콘
og-image.png    SNS 공유 미리보기 (1200×630)
preview-desktop.png / preview-mobile.png   검증 스크린샷
sample-card.png 실제 다운로드로 생성한 1080×1350 결과 카드
```

## 커스터마이즈

`app.js` 상단의 `CONFIG`만 수정하면 됩니다.

```js
const CONFIG = {
  siteUrl: 'https://bokchii.github.io/k-tarot-2027/',
  supportUrl: '', // 예: 'https://buymeacoffee.com/bokchii' — 비어 있으면 "후원 링크 준비 중"
  links: {
    saju: 'https://bokchii.github.io/k-saju-oracle/',
    reset: 'https://bokchii.github.io/year-reset-card-2027/'
  }
};
```

카드 문구는 `tarot-data.js`에서 카드별로 수정할 수 있습니다(`upKo/upEn`, `revKo/revEn`, `kwKo/kwEn`, `revKwKo/revKwEn`).

## 로컬 실행

빌드 과정이 없습니다. `index.html`을 브라우저로 열거나,

```bash
python3 -m http.server 8080
# http://localhost:8080/
```

## 배포 (GitHub Pages)

1. GitHub에서 공개 저장소 `k-tarot-2027` 생성
2. 이 폴더 내용을 `main` 브랜치 루트에 푸시
   ```bash
   git remote add origin https://github.com/BokChii/k-tarot-2027.git
   git push -u origin main
   ```
3. 저장소 **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**
4. 1~2분 뒤 https://bokchii.github.io/k-tarot-2027/ 확인

> Pickle GitHub 앱 토큰 권한 확인 결과: `contents: write`, `actions: write`, `issues: write`, `pull_requests: write`, `metadata: read` — **Administration(저장소 생성)·Pages 권한 없음**. 그래서 저장소 생성·Pages 켜기는 사용자가 GitHub에서 해야 합니다.

## 안내

오락·자기성찰을 위한 콘텐츠이며, 의학·투자·법률 등 전문적 판단의 근거가 아닙니다. 타로 해석은 전통적 상징을 현대적으로 풀어쓴 것입니다.
