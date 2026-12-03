# Math-Blog
Description  
  
### [개발환경]   
VS Code  
Git  
MSYS2  
Ruby  

### [설치방법]
https://rubyinstaller.org/downloads/ 접속  
Ruby+Devkit 3.0.x (x64) 버전 다운로드  
1. 모든 기본 설정 그대로 두고 설치  
2. MSYS2 설치 (자동으로 나타남)  
3. 설치 완료 후 검은 창(Command Prompt)이 뜨면  
 1, 2, 3을 차례로 입력하여 모든 구성요소 설치  
4. PowerShell이나 Command Prompt를 열고:  
```
ruby --version  
gem --version  
```
5. gem install bundler jekyll  
6. jekyll new my-math-blog # or jekyll new . --force   
7. bundle exec jekyll serve  

### [추가 생성 파일]  
_includes/mathjax.html 파일 만들기 <??>  
_layouts/default.html 파일 만들기 <레이아웃 템플릿 (모든 페이지의 기본 구조)>  

### [블로그 포스트 생성 방법]  
_posts 폴더 안에 .md 파일로 작성  

### [확인하기]  
기존 서버 종료 : Ctrl+C   
서버 재시작: bundle exec jekyll serve  

### [브라우저에서 확인]  
http://localhost:4000 접속  
  
### [Terminal 명령어로 add and push 방법]  
```git add .
git commit -m "Add MathJax support and first math post"
git push origin main
```
### [Markdown basic 명령어]
```
# 제목
## 부제목
**굵게** *기울임*
[링크](URL)
![이미지](이미지URL)
줄바꿈 : 스페이스바 *2
```


---

## [사이트 구조]

홈(`/`)은 프로필 포트폴리오, 블로그 목록은 `/blog/`로 분리되어 있습니다.

| 경로 | 파일 | 내용 |
|---|---|---|
| `/` | `index.html`, `styles.css`, `main.js` | 프로필 포트폴리오 (Jekyll이 처리하지 않고 그대로 서빙) |
| `/blog/` | `blog.markdown` | 기존 Jekyll 포스트 목록 |
| `/about/` | `about.markdown` | 소개 페이지 |
| 포스트 | `_posts/*.md` | 기존 그대로, MathJax 레이아웃 유지 |

### 프로필 내용 수정
`index.html`의 플레이스홀더(`홍길동`, `name@email.com`, `회사명 A`, `Project A` 등)를 실제 정보로 교체하세요.
색은 `styles.css` 맨 위 `:root`의 `--cover`, `--accent`, `--bg` 세 값만 바꾸면 전체에 반영됩니다.
프로젝트 이미지는 `assets/`에 넣고 `<span class="pj__ph">` 자리를 `<img>`로 교체하면 됩니다.

> `index.html`에는 Jekyll front matter가 없어 정적 파일로 그대로 복사됩니다. front matter를 추가하면 Jekyll이 처리하려 하니 주의하세요.

---

## [디자인 안 되돌리기]

디자인 선택지를 두 갈래로 나눠 관리합니다.

### 1. 통째로 다른 디자인 → git 태그

마크업이 완전히 달라 코드에 공존할 수 없는 것들입니다. 태그로 박아뒀습니다.

| 태그 | 내용 |
|---|---|
| `cover/graph` | 표지: 연결 그래프 노드 |
| `cover/space` | 표지: 우주 공간 + 입체 행성 노드 |
| `cover/shelf` | 표지: 가로 1단 수납장 (최초) |
| `whale/svg` | 고래: 손으로 그린 SVG |
| `whale/image` | 고래: 실제 일러스트 이미지 |
| `hover/up` | 책 호버: 위로 솟기 |
| `hover/forward` | 책 호버: 정면으로 나오기 |

```bash
git show cover/space:index.html | less      # 내용만 들여다보기
git checkout cover/space -- index.html styles.css   # 그 버전 파일로 되돌리기
git checkout main -- index.html styles.css          # 되돌린 걸 취소
git switch -c try/space cover/space         # 그 지점에서 새 가지 만들어 실험
```

되돌린 뒤 마음에 들면 그대로 커밋하고, 아니면 위 세 번째 줄로 취소하면 됩니다.

### 2. 같은 구조의 설정값 → 런타임 토글

CSS 몇 줄 차이라 코드에 함께 둡니다. `<html>` 의 `data-*` 로 갈아끼웁니다.

| 속성 | 값 | 뜻 |
|---|---|---|
| `data-pop` | `forward` / `up` | 책이 정면으로 나옴 / 위로 솟음 |
| `data-whale` | `all` / `cover` / `off` | 고래 둘 다 / 표지만 / 끄기 |

주소 끝에 **`?opt=1`** 을 붙이면 좌상단에 전환 패널이 뜹니다.
누른 값은 `localStorage` 에 남아 새로고침해도 유지되고, `?opt=1` 을 뺀
일반 접속에서는 패널이 렌더되지 않습니다.

```
https://dongjus.github.io/?opt=1
```

기본값을 바꾸려면 `index.html` 의 `<html lang="ko" data-pop="..." data-whale="...">`
를 고치면 됩니다. 기본값을 HTML 에 박아둔 건 첫 렌더에서 깜빡이지 않게 하기 위함입니다.

### 안을 새로 추가할 때

`main.js` 의 `OPTIONS` 에 항목을 더하고, `styles.css` 에
`[data-키="값"] { ... }` 규칙을 쓰면 패널에 자동으로 버튼이 생깁니다.

---

## [표지 영상 넣기]  (cover/blender 브랜치)

`assets/` 에 아래 파일을 넣으면 바로 재생됩니다. 코드 수정은 필요 없습니다.

| 파일 | 필수 | 설명 |
|---|---|---|
| `assets/blend.mp4` | ✅ | 현재 적용됨 (720×1280, 8.9초, 2.4MB) |
| `assets/blend.webm` | 선택 | VP9. 넣으려면 index.html 에 `<source>` 를 추가하세요 |
| `assets/blend-poster.jpg` | 선택 | 넣으면 `<video>` 에 `poster` 속성을 추가하세요 |

포스터가 없어도 자동재생이 막히거나 모션 최소화 설정이면
**영상의 첫 프레임을 정지 화면으로** 보여주므로 비어 보이지 않습니다.

### 권장 사양

- **해상도** 1280×720 이면 충분합니다 (배경으로 깔리고 스크림이 덮입니다)
- **길이** 6~12초, 끝과 시작이 이어지는 구간으로 자르면 반복이 자연스럽습니다
- **용량** 2~4MB 목표. 10MB 를 넘으면 첫 로딩이 눈에 띄게 느려집니다
- **음성** 반드시 제거하세요. 자동재생은 무음일 때만 허용됩니다

### 코드가 처리해 주는 것

- 무음·자동재생·반복·모바일 인라인 재생 (`playsinline`)
- 파일이 없거나 코덱이 안 맞으면 **영상 레이어를 숨기고 배경만** 남깁니다 (깨진 아이콘이 뜨지 않습니다)
- 자동재생이 차단되면 포스터 이미지로 대체합니다
- 글자 가독성을 위해 영상 위에 어두운 스크림을 덮습니다
- `prefers-reduced-motion` 설정이면 재생하지 않고 포스터만 보여줍니다

### 영상 구할 곳 (무료·상업이용 가능)

- **Pexels Videos** / **Pixabay** — 출처 표기 없이 상업 이용 가능
- **Coverr** — 웹사이트 배경용 영상 모음
- 검색어: `blender fruit`, `smoothie blending`, `fruit blend slow motion`

> 라이선스는 받으실 때 직접 확인해 주세요. 공개 포트폴리오에 올라갑니다.
