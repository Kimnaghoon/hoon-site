# 김낙훈 개인 브랜딩 페이지 — 무료 배포 가이드

링크인바이오 + 운동 저널 + 경력 + 후기 + 문의 + 디지털 명함(QR, 연락처 저장)을 한 페이지에 담은 정적 사이트입니다.
비용 0원: GitHub Pages(무료) + GitHub Actions(공개 저장소 무료).

## 폴더 구성
| 파일 | 하는 일 | 직접 고칠 일 |
|---|---|---|
| `index.html` | 페이지 화면 | 거의 없음 |
| `data/site.json` | 이름·직함·소개·채널·경력·서비스·후원/제휴 링크 | **여기만 고치면 됨** |
| `data/reviews.json` | 후기 목록 | 후기 추가/수정 |
| `data/posts.json` | 티스토리 운동 글 (자동 생성) | 손대지 않음 |
| `scripts/fetch-posts.mjs` | 티스토리 RSS에서 '경제 공부' 카테고리를 빼고 운동 글만 저장 | — |
| `.github/workflows/update-journal.yml` | 매일 오전 9시 자동 갱신 | — |
| `assets/profile.jpg` | 프로필 사진 (정사각형 권장) | 사진 넣기 |
| `assets/qrcode.js` | QR 생성 라이브러리 (MIT) | — |
| `assets/contact.js` | 연락처 저장·공유 공통 코드 | — |
| `card/index.html` | 디지털 명함 페이지 (QR·연락처 저장·이미지 저장) | — |
| `about/index.html` + `data/about.json` | "김낙훈은 누구인가?" 소개 페이지 | about.json 문구 수정 |

## 가장 쉬운 배포 (Netlify Drop, 약 5분, 무료)
1. https://app.netlify.com/signup 에서 무료 가입 (구글 계정으로 가입 가능)
2. https://app.netlify.com/drop 접속
3. hoon-site.zip 압축을 풀고, 나온 **hoon-site 폴더째로** 화면에 끌어다 놓기
4. 업로드가 끝나면 주소가 생깁니다 (예: random-name-123.netlify.app)
5. Site configuration → Change site name → `hoon-coach` 입력 → 주소가 hoon-coach.netlify.app 으로 바뀜 (이미 있으면 다른 이름)
6. 인스타그램 앱 → 프로필 편집 → 링크 → 외부 링크 추가 → 주소 붙여넣기
- 명함 페이지: 주소 뒤에 /card/ (예: hoon-coach.netlify.app/card/). QR은 배포된 주소를 자동으로 가리킵니다.
- 내용을 고친 뒤에는 Deploys 탭에서 폴더를 다시 끌어다 놓으면 업데이트됩니다.
- 한계: 티스토리 저널 자동 갱신(GitHub Actions)은 GitHub Pages로 올렸을 때만 동작합니다. Netlify Drop에서는 올린 시점의 글 목록이 보입니다.

## 배포 (GitHub Pages, 약 10분)
1. github.com 가입 → 오른쪽 위 **+** → **New repository**
2. 이름을 `아이디.github.io` 로 만들면 주소가 `https://아이디.github.io/` 가 됩니다. (Public 선택)
3. **Add file → Upload files** 로 이 폴더 안의 파일을 전부 올립니다.
   - `.github` 폴더는 숨김 폴더라 끌어다 놓기에서 빠질 수 있어요. 빠졌다면 **Add file → Create new file** 에서 이름을 `.github/workflows/update-journal.yml` 로 적고 내용을 붙여 넣으세요.
4. **Settings → Pages** → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save
5. **Settings → Actions → General** → Workflow permissions: **Read and write permissions** → Save
6. **Actions** 탭 → "운동 저널 자동 갱신" → **Run workflow** 한 번 눌러 첫 갱신
7. `data/site.json` 의 `siteUrl` 을 실제 주소(`https://아이디.github.io/`)로 바꿉니다. (QR이 이 주소를 가리킵니다)
8. 1~2분 뒤 주소로 접속해 확인 → 인스타그램 3개 계정 프로필 **웹사이트** 칸에 주소를 넣습니다.

> 대안: Cloudflare Pages도 무료입니다(`프로젝트명.pages.dev`). GitHub 저장소를 연결하면 같은 파일로 배포됩니다. 빌드 명령은 비워 두세요.

## 주소 활용
- 홈페이지: `https://아이디.github.io/` → 인스타 3개 계정 프로필 링크에 넣기
- 디지털 명함: `https://아이디.github.io/card/` → 휴대폰 홈 화면에 추가해 두고 만났을 때 보여주기
  - QR을 찍으면 홈페이지가 열립니다.
  - **연락처 저장**: 이름·직함·인스타 @sos_hoon.coach가 담긴 vCard(.vcf)
  - **링크 공유**: 카톡·문자로 명함 페이지 주소 보내기
  - **이미지 저장**: 1080×1350 명함 이미지(PNG, QR 포함)를 만들어 바로 공유하거나 저장. 카톡으로 보내기 좋습니다.
- QR과 이미지 속 주소는 `site.json` 의 `siteUrl` 을 따르니, 배포 후 꼭 실제 주소로 바꿔 주세요.

## 색 (3색)
제트 블랙 `#0E0E0E` · 볼트 라임 `#D4FF3A` · 화이트. `index.html` 위쪽 `--black / --volt / --white` 세 값만 바꾸면 전체 색이 바뀝니다.

## 문구 바꾸기
`data/site.json` 에서 `headline`(첫 화면 큰 제목, `[ ]` 로 감싼 단어는 라임색, 줄바꿈은 `\n`), `tagline`, `ctaLabel`(버튼 문구), `stats`(신뢰 지표 4칸), `closing`(맨 아래 문구)을 고치면 됩니다.

## 후기 관리 (둘 중 편한 방법)
- **JSON 파일**: GitHub에서 `data/reviews.json` 열고 연필 아이콘으로 수정 → Commit.
- **구글 시트**: 첫 줄에 `name, tag, text, source, date` 헤더 → **파일 → 공유 → 웹에 게시 → CSV** → 나온 주소를 `site.json`의 `reviews.sheetCsvUrl` 에 붙여 넣기. 이후엔 시트만 고치면 사이트에 반영됩니다.
- 네이버 플레이스 후기는 자동 수집이 약관상 막혀 있어 직접 옮겨야 합니다. 작성자 닉네임은 가리고(예: "30대 직장인") 원문을 짧게 발췌하는 것을 권합니다.

## 수익화 슬롯 (무료)
- 메인 문의 버튼 → 인스타그램 DM(@sos_hoon.coach)으로 바로 연결 (코칭·강의 문의).
- `site.json` → `support.items` 의 `url` 을 채우면 버튼이 나타납니다: 전자책 판매 링크, 제휴 링크(`"affiliate": true` 면 '제휴' 표시와 공정위 대가성 문구 자동 표시), 토스/카카오페이 송금 링크.

## 인스타그램 피드 연동
- 지금: 계정 링크 버튼 + 원하는 게시물을 골라 임베드. `site.json`의 `instagramEmbeds` 에 게시물 주소(`https://www.instagram.com/p/XXXX/`)를 넣으면 해당 게시물이 페이지에 박힙니다.
- 자동 피드: 계정을 프로페셔널(크리에이터/비즈니스)로 전환하고 페이스북 페이지와 연결한 뒤 Instagram Graph API 토큰을 발급하면, 위 Actions에 단계를 하나 추가해 최근 게시물을 자동으로 가져올 수 있습니다(무료, 토큰 60일마다 갱신 필요). 원하면 다음 단계로 붙여 드립니다.

## 티스토리 필터 조정
`site.json` → `journal.excludeCategories` 에 적힌 이름으로 시작하는 카테고리는 제외됩니다. 현재 `경제 공부`(뉴스 요약·투자 공부노트 포함), `테스트`.
특정 카테고리만 보이게 하려면 `includeCategories` 에 이름을 적으세요.
