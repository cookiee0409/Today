# 오늘의 할일 · Today's To-Do

하루 할 일을 배너형 카드로 보고, 한 번의 클릭으로 완료하며 화려한 이펙트로 성취감을 주는 웹 앱입니다.
반복 일정(매일/특정 요일/특정 날짜/주기/반복 없음), 탭 분류, 드래그 정렬, 시간·메모, 정렬 옵션, 연속 달성(스트릭),
달성 기록, 효과음, 5가지 테마, 일정별 SD 도트 캐릭터, 그리고 **관리자용 추천 일정 편집기**를 포함합니다.

핵심 UI와 로직은 빌드 없이 동작하는 `index.html`에 있으며, 캐릭터·효과음 자산은 `assets/`에서 로드합니다. (효과 라이브러리와 폰트는 CDN에서 로드)

## 로컬 실행

- 가장 간단한 방법: `index.html`을 브라우저로 엽니다.
  - 단, `file://`로 열면 효과음 샘플(`/assets/sfx/*.wav`)과 `recommendations.json`이 로드되지 않습니다(각각 내장 신디사이저 / 기본 추천으로 자동 폴백).
- 사운드·추천까지 완전하게 확인하려면 로컬 서버로 여세요:
  ```bash
  python -m http.server 8000
  # http://localhost:8000/index.html
  ```

## GitHub → Vercel 배포 (정적)

이 저장소는 **빌드 없이 정적 파일을 그대로 서빙**하도록 설정돼 있습니다(`vercel.json`).

1. 이 저장소를 GitHub에 푸시합니다.
2. [Vercel](https://vercel.com)에서 **Add New → Project → GitHub 저장소 선택**.
3. 프레임워크 프리셋은 자동으로 "Other"로 잡히며, `vercel.json`이 빌드를 건너뛰고 루트를 정적 서빙합니다. 그대로 **Deploy**.
4. 배포 후 `https://<프로젝트>.vercel.app` 에서 앱이 열립니다.

> 혹시 Vercel이 빌드를 시도하며 실패하면, 대시보드의 **Settings → Build & Development Settings**에서
> Framework Preset = *Other*, Build Command = *비움(Override 끄기)*, Output Directory = *비움*, Install Command = *비움* 으로 두면 됩니다.

정적 자산은 `Cache-Control: immutable`로, `recommendations.json`과 HTML은 재배포 시 바로 갱신되도록 짧은 캐시로 설정돼 있습니다.

## 추천 일정 관리 (관리자)

배포된 앱의 방문자에게 보이는 "추천" 목록은 저장소 루트의 **`recommendations.json`** 파일에서 옵니다.
이 파일을 손으로 편집해도 되지만, 두 가지 편한 방법이 있습니다.

### 방법 A — 별도 관리자 패널에서 GitHub로 바로 반영 (매일 업데이트 추천)

`/admin.html` 은 추천을 편집하고 **버튼 한 번으로 GitHub에 커밋**하는 전용 패널입니다. 커밋되면 Vercel이 재배포하며 추천 탭이 갱신됩니다. 매일 업데이트에 적합합니다.

1. `https://<프로젝트>.vercel.app/admin.html` 접속 → **비밀 키** 입력(또는 `admin.html?key=<비밀키>`).
2. **GitHub 연결**에 Personal Access Token을 한 번 입력합니다(이 브라우저에만 저장). 토큰은 GitHub → Settings → Developer settings → **Fine-grained tokens** 에서 `cookiee0409/Today` 저장소에만, **Contents: Read and write** 권한만 주어 만드세요. **연결 확인** 버튼으로 검증할 수 있습니다.
3. **배포본 불러오기** → 추천 추가/편집/삭제/순서변경 → **GitHub에 반영(커밋)**. 끝.
4. 다음부터는 키·토큰이 기억되므로, 접속 → 편집 → 커밋만 하면 됩니다.

> 토큰은 저장소·서버로 전송되지 않고 오직 GitHub API 호출에만 쓰입니다. 그래도 유출되지 않게 관리하고, 위처럼 **최소 권한**으로 발급하세요.

### 방법 B — 앱 내 편집기에서 내보내 커밋

앱 안의 편집기로 만든 뒤 JSON을 내보내 직접 커밋하는 방식입니다. 관리자 화면은 **비밀 키**로만 열립니다.

1. 배포 URL 뒤에 `?admin=<비밀키>`(또는 `#admin=<비밀키>`)를 붙여 엽니다. 예: `https://<프로젝트>.vercel.app/?admin=<비밀키>`
   비밀 키는 저장소에 저장하지 않고 별도로 관리합니다(코드에는 키의 해시만 들어 있음).
2. 우측 상단 **추천** 버튼을 누르면 "추천 일정 관리" 화면이 열립니다.
3. **+ 새 추천**으로 항목을 추가하고(이모지·제목·설명·분류·시간·중요도·메모), `✎`로 편집, `✕`로 삭제, `▲▼`로 순서 변경.
4. **JSON 내보내기 → 복사 / 파일 다운로드**로 `recommendations.json` 내용을 받습니다.
5. 받은 내용을 저장소 루트의 `recommendations.json`으로 **저장(덮어쓰기) → 커밋 → 푸시**하면, Vercel이 재배포하며 **추천 탭 내용**이 모든 사용자에게 반영됩니다.

동작 원칙:
- 내가 올린 추천은 **추천 탭에만** 표시됩니다. 사용자가 **+ 추가**를 눌러야 각자의 목록에 들어갑니다(자동 주입 없음).
- 사용자의 일정은 **각자의 브라우저(localStorage)에 저장**됩니다(데스크탑·모바일 각각).
- 내가 `recommendations.json`을 바꿔 재배포해도 **사용자가 이미 저장/추가한 일정은 변하지 않습니다**(추가 시점에 값이 복사되어 이후 추천과 독립).
- 관리자 편집 내용은 **이 브라우저(localStorage)에만 임시 저장**됩니다. 실제 배포 반영은 위 5번(커밋·재배포)이 있어야 합니다.
- **배포본 불러오기** 버튼은 현재 배포된 `recommendations.json`(또는 기본 추천)에서 편집 초안을 다시 시작합니다.

### 비밀 키 변경 방법

1. 배포된 페이지(또는 로컬)에서 브라우저 콘솔을 열고 아래를 붙여넣어 새 키의 해시를 구합니다.
   ```js
   (k=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<k.length;i++){let c=k.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677);}a=Math.imul(a^(a>>>16),2246822507);a^=Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507);b^=Math.imul(a^(a>>>13),3266489909);return 4294967296*(2097151&b)+(a>>>0);})('여기에-새-키')
   ```
2. 출력된 숫자를 `index.html`의 `var ADMIN_HASH = ...;` 값으로 교체하고 커밋·재배포합니다.
3. `?admin` 게이트는 편의용 은닉일 뿐 강력한 보안은 아닙니다. 방문자가 키를 몰라도 자기 브라우저의 임시 편집만 가능하고, 실제 배포 반영은 저장소 커밋 권한이 있어야 하므로 안전합니다.

## 일정별 응원 캐릭터

일정마다 A(플래너)·B(다이어리)·C(액티브) 중 원하는 사람형 SD 도트 캐릭터를 선택할 수 있습니다.
일정의 제목과 설명에 포함된 단어를 바탕으로 **독서·운동·일상·휴식·업무** 그림을 자동 선택합니다.
예를 들어 `스트레칭`이나 `산책`이 들어간 일정에는 운동 그림이 표시됩니다. 캐릭터는 카드 안의 같은 자리를
유지하면서 제자리 점프 또는 좌우 흔들림으로 움직이며 클릭을 방해하지 않습니다.

## 코인 · 상점 · PWA · 알림

- **코인 지갑 + 캐릭터 상점**: 할 일을 완료하면 코인이 쌓이고(에어드랍 탭은 더 많이), 좌하단 🪙 버튼의 상점에서 캐릭터 장식을 사서 씌울 수 있습니다.
- **PWA 설치형 + 오프라인**: `manifest.webmanifest` + `sw.js`로 모바일 홈화면 설치와 오프라인 동작을 지원합니다.
- **시간 알림**: 좌하단 🔔 버튼으로 켜면, 시간이 설정된 오늘의 미완료 할 일을 그 시각에 알립니다(브라우저 권한 필요, **앱/PWA가 실행 중일 때** 동작).

## 데이터 백업 · 복원

사용자 일정은 각 기기의 브라우저(localStorage)에만 저장됩니다. 좌하단 **달성 기록** 패널 하단의
**데이터 백업·복원**에서 내 데이터를 JSON 파일로 내보내(백업) 두거나, 다른 기기에서 가져올(복원) 수 있습니다.

> 재배포는 배포된 코드만 교체하고 사용자 데이터는 건드리지 않습니다. 저장 키(`todayTodo.v2`)를 바꾸지 않는 한
> 새 버전을 올려도 각자가 저장해 둔 일정은 그대로 유지됩니다.

## OpenAI Apps 호스팅 (선택)

`.openai/hosting.json` + `scripts/build.mjs`는 OpenAI Apps용 워커 번들을 만듭니다(Vercel 배포에는 불필요).

```bash
npm run build   # dist/server/index.js 생성 (index.html + 사운드 + 캐릭터 + recommendations.json 임베드)
```

## 파일 구조

- `index.html` — 앱 전체(마크업·스타일·로직 단일 파일)
- `admin.html` — 별도 관리자 패널(추천 편집 + GitHub 직접 커밋). 비밀 키로 접속.
- `recommendations.json` — 배포 사용자에게 보이는 추천 목록(관리자 편집기의 결과물)
- `manifest.webmanifest`, `sw.js` — PWA 설치/오프라인
- `assets/characters/*.png` — 일정별 사람형 SD 도트 캐릭터 A·B·C
- `assets/characters/states/*.png` — 캐릭터별 독서·운동·일상·휴식·업무 상태 그림
- `assets/icons/*.png` — PWA 앱 아이콘
- `assets/sfx/*.wav` — 효과음 샘플
- `vercel.json` — Vercel 정적 배포 설정
- `scripts/build.mjs`, `dist/server/index.js` — OpenAI Apps 워커 빌드(선택)
- `Today's To-Do UI/` — 초기 디자인 레퍼런스(프로토타입·핸드오프 문서)
