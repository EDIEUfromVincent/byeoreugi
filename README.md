# 벼르기

초등 임용 1차(교육과정·교직논술) 대비 인출 학습 웹앱. 한 개의 정적 HTML(`site/index.html`)로 동작한다.

- 문제 풀이(오답 우선), 연상 암기(두문자·기억의 궁전·순서 벽돌깨기·흘려듣기), 학습 게임, 교직논술 자기채점, AI 튜터(본인 Claude API 키, 브라우저에만 저장)
- 기록은 브라우저 localStorage, 선택적으로 Google Sheets(Apps Script `Code.gs`) 연동
- 사용법: `docs/사용법.md`

## 배포 (Railway)
`Dockerfile`이 nginx로 `site/`를 서빙한다. Railway가 주는 `PORT`를 그대로 쓴다.

```bash
railway up
```

## 로컬 실행
```bash
python3 -m http.server 8080 --directory site
```
