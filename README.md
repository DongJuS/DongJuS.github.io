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
