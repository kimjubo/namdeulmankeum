# 남들만큼

> 많은 걸 바란 게 아닙니다. 그저 남들만큼만.

101동에 사는 네 식구의 한 해(최대 네 해)를 돌보는 가족 시뮬레이션 프로토타입입니다. 체면 게이지의 기준은 이웃 평균이 정합니다.

**플레이:** https://kimjubo.github.io/namdeulmankeum/

## 직접 실행
`남들만큼.html`을 내려받아 브라우저로 열면 됩니다. 설치도 인터넷도 필요 없습니다.

## 개발
- `node tools/serve.js`: http://localhost:8437 에서 실행
- `node tools/build.js`: 단일 파일 `남들만큼.html` 다시 만들기
- `node tests/balance.js 60`: 성향별로 한 해를 60번씩 자동 진행
- `node tests/balance.js 25 섞기 years`: 네 해를 이어서 자동 진행
