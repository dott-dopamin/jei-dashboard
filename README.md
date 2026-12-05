# GAME ARCHIVE — 분리 배포용

기존 `jei-dashboard` 저장소의 게임 관련 페이지만 모은 **독립 사이트용 소스**입니다.

## 권장 새 저장소 및 공개 주소

- 저장소: `dott-dopamin/game-archive` (공개 저장소)
- GitHub Pages: `https://dott-dopamin.github.io/game-archive/`

## 포함한 페이지

- `index.html`, `games.html`: 보드게임 서고 (동일한 페이지, 기존 링크 호환)
- `shelf.html`: 공개 책장
- `play-log.html`: 플레이 로그
- `rules-notes.html`: 잔룰 노트
- `pandemic-legacy-s1.html`, `pandemic-legacy-s2.html`: 시즌별 캠페인 기록
- `archive-header.css`, `style.css`: 게임 페이지 스타일

개인 업무 대시보드, 일정, TODO, 메모 등의 코드는 이 배포용 소스에 포함하지 않았습니다.

## 배포

1. 새 GitHub 공개 저장소 `game-archive` 생성
2. 이 브랜치를 ZIP으로 내려받아 압축을 풀고 **안의 파일만** 새 저장소 최상위에 업로드 (폴더 한 단계 더 들어가면 안 됨)
3. 새 저장소 `Settings > Pages > Build and deployment`에서 `Deploy from a branch`, `main`, `/(root)` 선택 후 저장
4. `https://dott-dopamin.github.io/game-archive/`에서 정상 작동 확인
5. 확인 후 원래 `jei-dashboard` 저장소에 있는 게임 페이지는 리디렉션 또는 정리하고 대시보드의 게임 아카이브 메뉴를 제거

## 데이터 유의

- 데이터는 기존 Supabase 프로젝트에 그대로 저장되며, 프로젝트나 테이블을 삭제/복제하지 않습니다.
- 같은 `dott-dopamin.github.io` 호스트에서 경로만 달라지므로 브라우저 로컬 저장소의 origin은 그대로 유지됩니다.
- 기존 개인 대시보드와 게임 아카이브는 **코드 저장소만** 독립이며, 게임에 기존 Supabase 프로젝트가 연결됩니다. DB까지 물리적으로 분리하는 작업은 포함하지 않았습니다.
- 신규 저장소 배포 확인 전 기존 게임 HTML을 삭제하지 마세요.
