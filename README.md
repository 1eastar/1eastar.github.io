# Dongjin Kang — 개인 홈페이지

Jekyll로 만드는 GitHub Pages 홈페이지입니다. [참고 저장소](https://github.com/sylee0520/sylee0520.github.io)의 실제 템플릿과 CSS를 바탕으로 개편했습니다. 원본의 Skeleton 그리드, 800px 본문, Raleway 글꼴, 프로필 헤더, 논문 버튼, Vitæ 타임라인을 사용합니다. 출처는 [THIRD_PARTY.md](THIRD_PARTY.md)에 정리되어 있습니다.

## 내용 수정

디자인을 바꾸지 않는 한 `_data`의 아래 파일만 수정하면 됩니다. YAML은 탭 대신 공백으로 들여쓰기합니다.

| 파일 | 관리하는 내용 |
| --- | --- |
| [`_data/profile.yml`](_data/profile.yml) | 이름, 소속, 이메일, 사진, 소셜 링크, 소개, CV PDF 경로, 검색·공유 설명 |
| [`_data/news.yml`](_data/news.yml) | 최근 소식과 날짜 |
| [`_data/publications.yml`](_data/publications.yml) | 논문, 저자, 연도, 학회, 수상, Paper·Code 등의 링크 |
| [`_data/awards.yml`](_data/awards.yml) | Awards & Honors의 수상명, 학회(`venue`), 연도, 수여 기관, 설명(`description`, Markdown 지원), 링크 |
| [`_data/education.yml`](_data/education.yml) | 학교, 학위, 기간, 지도교수 |
| [`_data/experience.yml`](_data/experience.yml) | 회사, 직책, 기간, 연구 내용, 멘토 |
| [`_data/vitae.yml`](_data/vitae.yml) | Vitæ 타임라인 전용 이력 — 학력·경력 데이터와 독립적으로 관리 |
| [`_data/homepage.yml`](_data/homepage.yml) | 섹션 제목·순서, 공동 기여 설명, 푸터 문구 |

홈페이지의 Education과 `/cv/`의 학력은 `education.yml`, `/cv/`의 경력은 `experience.yml`을 사용합니다. 논문은 홈페이지, `/publications/`, `/cv/`에서 `publications.yml`을 함께 사용합니다. Vitæ 타임라인은 별도 `vitae.yml`만 사용하므로 독립적으로 수정할 수 있습니다. 홈페이지와 `/cv/` 맨 아래의 Awards & Honors는 `awards.yml`을 함께 사용합니다. 비어 있는 소식·학력·논문·수상·Vitæ 섹션은 자동으로 숨겨집니다. `_pages/about.md`에는 페이지 설정만 있습니다.

### 프로필과 CV

`profile.yml`의 `about`에는 문단별로 Markdown을 입력합니다. `links`에는 아이콘 이름과 링크를 추가합니다. 지원 아이콘은 `scholar`, `semantic-scholar`, `github`, `linkedin`, `orcid`, `email`이며, 그 외 값은 링크 이름으로 표시됩니다. URL이 비어 있는 링크는 숨겨집니다.

```yaml
name: Dongjin Kang
role: M.S. student at Yonsei University
email: ehdwls6703@gmail.com
photo: /images/profile.png
cv_url: /assets/cv.pdf
about:
  - >-
    첫 번째 소개 문단입니다. [연구실](https://example.com) 링크와
    **강조**를 사용할 수 있습니다.
```

CV PDF를 `assets/cv.pdf`에 넣고 `cv_url`을 지정하면 상단 CV 아이콘이 해당 파일을 엽니다. `cv_url: ""`이면 실제 학력·경력·논문으로 만든 `/cv/` 페이지를 엽니다. CV 페이지의 **Print / Save as PDF**로 인쇄하거나 PDF로 저장할 수도 있습니다. 사진은 지정한 경로의 이미지로 교체하면 됩니다.

### 논문 추가

```yaml
- title: "논문 제목: 부제"
  year: 2026
  authors: Dongjin Kang‡, Coauthor Name‡, Another Author
  venue: NeurIPS 2026
  award: Spotlight
  links:
    - label: Paper
      url: https://arxiv.org/abs/0000.00000
    - label: Code
      url: https://github.com/example/project
```

연도는 자동으로 최신순 정렬되고 같은 연도에서는 파일에 쓴 순서를 따릅니다. 프로필의 이름은 저자 목록에서 자동으로 강조되고 `‡`는 위첨자로 표시됩니다. `award`는 선택사항이며, 링크가 아직 없으면 `links: []`로 둡니다. 홈페이지를 가리키던 첫 논문의 임시 링크는 비워 두었습니다.

### 소식·학력·경력

소식은 `news.yml` 위쪽에 추가합니다. 날짜는 `"2026.12"`처럼 따옴표로 감싼 문자열을 사용하세요. `text`에는 Markdown 링크와 강조를 쓸 수 있습니다.

```yaml
- date: "2026.12"
  text: "Our paper was accepted to **NeurIPS 2026**!"
```

학력과 경력은 `education.yml`, `experience.yml`에 쓴 순서대로 표시됩니다.

Vitæ 타임라인은 **`vitae.yml`에서 별도로 정의**합니다. `education.yml`과 `experience.yml`을 수정해도 Vitæ에는 반영되지 않으며, 반대 방향으로도 영향을 주지 않습니다. `sort_date` 최신순으로 정렬하며 `category: work`는 왼쪽, `category: school`은 오른쪽에 표시합니다. 화면에 보이는 기간은 `period`로 따로 관리합니다.

```yaml
- place: Research Lab
  category: school
  sort_date: "2026-03"
  period: Mar. 2026 – present
  role: Ph.D. Student
  description: "타임라인에서만 표시할 설명입니다. **Markdown**을 사용할 수 있습니다."
```

초기 데이터는 기존 페이지의 내용을 보존했습니다. 현재 학생 신분, 소개의 학사 졸업일(Feb. 2024)과 학력의 기간(2017–2023), 2025년으로 분류된 “One Missing Piece…”의 학회 표기(ACL 2024 Industry)는 필요에 맞게 확인 후 수정하세요.

## 로컬 실행

Ruby 3.2 이상과 Bundler를 권장합니다.

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1 --livereload
```

<http://127.0.0.1:4000>에서 확인할 수 있습니다. 데이터와 템플릿을 저장하면 자동으로 다시 빌드되고 브라우저도 새로고침됩니다. 이전에 열어 둔 페이지는 한 번 새로고침해 자동 반영 기능을 연결하세요. `_config.yml`을 바꾸면 서버를 재시작하세요.

```sh
bundle exec jekyll build
```

완성 파일은 `_site/`에 생성됩니다. GitHub Pages에서 지원하는 Jekyll 3.10 및 `jekyll-sitemap`, `jekyll-redirect-from` 플러그인만 사용합니다. 기존 저장소의 GitHub Pages 배포 설정을 그대로 사용할 수 있습니다. 프로젝트 하위 경로에 배포한다면 `_config.yml`의 `url`과 `baseurl`을 바꾸세요.

## 디자인 수정

- `_layouts/academic.html`: 공통 문서·프로필·푸터
- `_layouts/home.html`: 데이터에 따른 홈페이지 섹션 출력
- `_includes/academic/`: 프로필 링크, 학력, 논문, 타임라인
- `assets/css/academic.css`: 원본 스타일과 반응형·접근성·인쇄 보완
- `assets/css/timeline.css`: 원본 Vitæ 타임라인
- `assets/vendor/`: 원본에서 가져온 Skeleton, Normalize, Font Awesome

이전 Academic Pages 예제와 도구는 소스로 보관하되 `_config.yml`에서 배포 대상에서 제외했습니다. 예제 PDF는 `files/`에 있으므로 실제 CV는 `assets/`에 추가하세요.
