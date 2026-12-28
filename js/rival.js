/* 남들만큼 — 1203호. 이웃 평균에 얼굴이 생기면, 그 얼굴에도 사정이 있다 */
(function () {
  const clamp = G.clamp;
  // look: 남에게 보이는 말, rung: 사다리에서 서 있는 칸
  const FIRST = {
    dad: { name: '강석', full: '최강석', age: 50, face: 'img/rival/dad.jpg', rung: 3, look: ['대기업 부장, 상무 후보', 4, '대기업 상무'], over: '강석 씨가 요즘 일찍 들어와요. 일부러요. 워라밸이 대세잖아요' },
    mom: { name: '미라', full: '윤미라', age: 46, face: 'img/rival/mom.jpg', rung: 2, look: ['공동구매 대표, 이웃 2만 명'], over: '수진 씨 승진하셨다면서요? 저는 매이는 게 싫어서 일부러 안 다녀요' },
    dau: { name: '지안', full: '최지안', age: 18, face: 'img/rival/dau.jpg', rung: 3, look: ['전교 3등'], over: '그 댁 서연이 많이 올랐다면서요? 우리 지안이는 점수보다 인성을 봐요' },
    son: { name: '도윤', full: '최도윤', age: 12, face: 'img/rival/son.jpg', rung: 3, look: ['영재원 준비 중', 2, '영재원 합격'], over: '민준이 요즘 잘한다면서요? 우리 도윤이는 이제 좀 놀리려고요. 놀이도 계획표에 넣었어요' }
  };
  /* kind: keep 따라잡기, cmp 비교하기, ask 안부 묻기. truth는 안부를 물었을 때만 알게 된다 */
  const SCENE1 = {
    1: { id: 'mom', to: 'mom', t: '별건 아닌데 대리석', b: '1203호 문이 활짝 열려 있다. 미라 씨가 바닥을 닦는 척하며 말한다. "별건 아닌데 이번에 대리석으로 바꿨어요. 이탈리아 거예요. 양말 신으면 미끄러워요." 수진은 자기 양말을 봤다.', c: [
      { kind: 'keep', l: '우리도 거실 러그를 새로 산다 (-90만)', r: '러그를 깔았다. 미라 씨가 보고 말했다. "어머, 러그 예쁘다. 저희도 전에 그런 거 썼는데." 전에.', fx: { cash: -90, repute: 4, stress: { mom: -4, dad: 5 } } },
      { kind: 'cmp', l: '집에 와서 "1203호는 바닥도 다르더라"라고 한다', r: '정호는 특근을 하루 더 잡았다. 서연은 바닥을 내려다봤다. 바닥은 잘못한 것이 없었다.', fx: { promo: 1, stress: { dad: 10, dau: 4, mom: 4 }, hurt: { dad: 5 } } },
      { kind: 'ask', l: '"손목은 괜찮으세요?" 파스를 본다', r: '미라 씨가 소매를 내렸다. 한참 있다가 문을 닫고 말했다. "사실 협찬이에요. 석 달 동안 매일 사진 올려야 해요. 앉아 본 적은 없어요."', truth: '대리석은 협찬이다. 거실에 앉아 본 적이 없다', fx: { stress: { mom: -9 }, need: { mom: { bond: 8 } }, mem: '{m}, 수진은 1203호 식탁 밑에 나란히 앉아 커피를 마셨다. 대리석은 차가웠고, 거기가 사진에 안 나오는 자리였다.' } }] },
    2: { id: 'son', to: 'son', t: '현수막에 적힌 이름', b: '단지 입구에 현수막이 걸렸다. "축 최도윤 영재원 합격." 관리사무소는 불법 현수막이라고 방송했고, 글씨가 크고 잘 보인다고 덧붙였다. 민준이 현수막을 소리 내어 읽었다.', c: [
      { kind: 'keep', l: '도윤이가 다닌 학원에 등록한다 (-60만)', r: '상담 실장이 물었다. "도윤이 어머니 소개로 오셨어요?" 할인은 없었다. 소개비는 있었다.', fx: { cash: -60, repute: 2, grade: { son: 4 }, stress: { son: 9 } } },
      { kind: 'cmp', l: '"도윤이는 너랑 같은 반이잖아"라고 한다', r: '민준이 대답했다. "응. 급식도 같은 거 먹어." 그날 밤 민준은 두 시까지 문제집을 폈다. 푼 것은 아니다.', fx: { grade: { son: 3 }, hurt: { son: 11 }, stress: { son: 9 } } },
      { kind: 'ask', l: '놀이터에 혼자 있는 도윤에게 아이스크림을 준다', r: '도윤이 시계를 보고 말했다. "4분 있어요." 그네를 탄 게 언제였냐고 묻자 연도로 대답했다. 민준이 옆 그네에 앉았다. 둘은 4분을 11분으로 늘렸다.', truth: '하루에 노는 시간이 4분이다. 그네를 좋아한다', fx: { cash: -1, repute: -1, stress: { son: -10, mom: -3 }, need: { son: { bond: 12 } }, mem: '{m}, 민준은 1203호 도윤과 그네를 탔다. 4분만 타기로 했는데 11분을 탔다. 둘 다 혼나지 않았다.' } }] },
    4: { id: 'dad', to: 'dad', t: '지하 2층의 새 차', b: '강석 씨가 상무가 되었다. 지하 주차장에서 정호 옆 칸에 새 차가 들어왔다. "박 차장, 아직 그 차 타? 오래 타는 것도 실력이야." 정호는 웃었다. 정호의 차는 시동이 두 번 만에 걸렸다.', c: [
      { kind: 'keep', l: '세차하고 광택까지 낸다 (-35만)', r: '11년 된 차가 9년 된 차처럼 보였다. 이튿날 비가 왔다.', fx: { cash: -35, repute: 3, stress: { dad: -3 } } },
      { kind: 'cmp', l: '이를 악물고 주말에도 출근한다', r: '정호는 사무실에 1등으로 도착했다. 주말이라 2등은 없었다.', fx: { promo: 2, bond: -4, stress: { dad: 13 }, hurt: { dau: 3, son: 4 } } },
      { kind: 'ask', l: '"요즘 잠은 좀 주무세요?"라고 묻는다', r: '강석 씨는 차 문을 닫지 못했다. "법인차야. 상무는 계약이 1년짜리고." 둘은 지하 2층에 10분을 서 있었다. 환풍기 소리가 대신 한숨을 쉬었다.', truth: '차는 회사 것이고, 상무 계약은 1년짜리다', fx: { stress: { dad: -13 }, need: { dad: { bond: 10 } }, mem: '{m}, 정호는 지하 2층 주차장에서 1203호 강석 씨와 10분을 서 있었다. 둘 다 처음으로 직함을 빼고 불렀다.' } }] },
    5: { id: 'dau', to: 'dau', t: '전교 3등의 문제집', b: '엘리베이터에 서연과 지안이 같이 탔다. 미라 씨가 말한다. "우리 지안이 문제집, 버릴 건데 서연이 줄까? 다 풀어서 답은 없는데." 지안이 층수 버튼만 보고 있다. 서연도 층수 버튼만 보고 있다.', c: [
      { kind: 'keep', l: '같은 문제집을 새것으로 전부 산다 (-25만)', r: '문제집 열네 권이 도착했다. 서연은 순서대로 꽂았다. 꽂는 데는 재능이 있었다.', fx: { cash: -25, grade: { dau: 3 }, stress: { dau: 8 } } },
      { kind: 'cmp', l: '"지안이는 자습실에서 제일 늦게 나온대"라고 한다', r: '서연은 그날부터 지안보다 10분 늦게 나왔다. 지안도 그날부터 10분 늦게 나왔다. 자습실 전기세가 올랐다.', fx: { grade: { dau: 3 }, hurt: { dau: 12 }, stress: { dau: 11 } } },
      { kind: 'ask', l: '엘리베이터를 붙잡고 "저녁은 먹었니?"라고 묻는다', r: '지안은 대답을 못 했다. 등수를 묻지 않은 어른은 오랜만이라고 했다. 넷이 먹던 식탁에 의자를 하나 더 놓았다. 지안은 밥을 두 그릇 먹고 서연의 화분 이름을 전부 외웠다.', truth: '전교 3등이라 혼났다. 저녁은 늘 혼자 먹는다', fx: { bond: 6, stress: { dau: -11, mom: -3 }, hurt: { dau: -6 }, mem: '{m}, 서연 옆에 1203호 지안이 앉아 저녁을 먹었다. 의자가 하나 모자라서 정호가 빨래 바구니에 앉았다.' } }] },
    7: { id: 'dau', to: 'dau', t: '벤치의 두 고3', b: '밤 11시, 단지 벤치에 지안이 앉아 있다. 수능까지 한 달. 미라 씨는 단톡방에 "우리 지안이는 긴장을 안 해요"라고 올렸다. 지안의 손에는 모의고사 성적표가 접혀 있다. 아주 작게.', c: [
      { kind: 'keep', l: '지안이 받는 마무리 과외를 알아본다 (-80만)', r: '선생님은 이름을 말하지 않았다. 다들 아는 사람이라고 했다. 서연의 풀이가 3초 빨라졌다.', fx: { cash: -80, exam: 2, stress: { dau: 7 } } },
      { kind: 'cmp', l: '"쟤도 저렇게까지 하잖아"라고 한다', r: '서연이 말했다. "쟤 지금 우는 거야." 그러고는 방으로 들어갔다. 불은 새벽까지 켜져 있었다.', fx: { exam: 1, hurt: { dau: 13 }, stress: { dau: 10 } } },
      { kind: 'ask', l: '서연에게 따뜻한 캔 음료 두 개를 쥐여 준다 (-1만)', r: '서연은 옆에 앉아 말없이 캔을 건넸다. 지안이 물었다. "너는 되고 싶은 거 있어?" 서연이 대답했다. 지안은 부럽다고 했다. 전교 3등이 서연을 부러워한 첫날이었다.', truth: '되고 싶은 것이 없다. 서연을 부러워한다', fx: { cash: -1, exam: 1, stress: { dau: -13 }, need: { dau: { bond: 14 } }, mem: '{m} 밤 11시, 서연은 1203호 지안에게 캔 음료를 건넸다. 둘은 시험 얘기만 빼고 다 했다.' } }] },
    10: { id: 'dad', to: 'dad', t: '평일 오후의 넥타이', b: '평일 오후 세 시, 구립 도서관 신문 코너에 강석 씨가 앉아 있다. 넥타이를 맸고 서류 가방도 있다. 단톡방에서는 "해외 출장 중"이다. 정호와 눈이 마주쳤다.', c: [
      { kind: 'keep', l: '우리도 해외여행을 예약했다고 말한다 (-120만)', r: '말해 버렸으니 예약했다. 강석 씨는 좋겠다고 했다. 신문은 거꾸로 들려 있었다.', fx: { cash: -120, repute: 5, bond: 4, stress: { dad: 4, son: -6, dau: -4 } } },
      { kind: 'cmp', l: '못 본 척하고 단톡방에는 슬쩍 흘린다', r: '소문은 네 시간 만에 옆 동까지 갔다. 우리 집 체면이 올랐다. 정호는 저녁을 남겼다.', fx: { repute: 7, stress: { dad: 14 }, hurt: { mom: 5 } } },
      { kind: 'ask', l: '옆자리에 앉아 신문을 반으로 나눈다', r: '한참 뒤 강석 씨가 말했다. "두 달 됐어. 집에는 아직 말 못 했어." 정호는 이유를 묻지 않았다. 대신 점심 메뉴를 물었다. 그날 강석 씨는 집에 전화를 걸었다.', truth: '두 달 전에 회사를 나왔다. 가족에게 이제 말했다', fx: { stress: { dad: -12 }, need: { dad: { bond: 12 } }, mem: '{m}, 정호는 도서관에서 1203호 강석 씨와 신문을 반으로 나눠 읽었다. 정호가 받은 쪽은 구인란이었다.' } }] }
  };
  const TAG1 = { keep: ['따라잡기', '돈을 쓰고 평판을 지킨다. 이웃 평균도 같이 오른다'], cmp: ['비교하기', '당장은 효과가 있다. 우리 집 사람이 다친다'], ask: ['안부 묻기', '속사정을 알면 이웃 평균이 덜 무섭다'] };
  /* 둘째 해: 새로 온 1203호는 우리 집을 부러워한다. 이번에는 우리가 옆집이다 */
  const SECOND = {
    dad: { tag: '1203호', name: '준호', full: '오준호', age: 34, face: 'img/rival/dad2.jpg', rung: 2, look: ['대리 7년 차, 신혼 대출 30년'], over: '정호 형님 보면서 배웁니다! 저도 그 나이엔 그렇게 될 수 있겠죠?' },
    mom: { tag: '1203호', name: '예린', full: '한예린', age: 33, face: 'img/rival/mom2.jpg', rung: 2, look: ['육아휴직 중, 복직 미정'], over: '수진 언니네는 어떻게 그렇게 다 하세요? 비결 좀 알려 주세요' },
    dau: { tag: '3층', name: '지안', full: '최지안', age: 19, face: 'img/rival/dau.jpg', rung: 3, look: ['명문대 입학, 전공은 엄마가 골랐다'], over: '서연이 요즘 좋아 보여요. 저희 지안이도 웃는 얼굴을 봤으면 해요' },
    son: { tag: '1203호', name: '하람', full: '오하람', age: 6, face: 'img/rival/son2.jpg', rung: 3, look: ['유치원 형님반'], over: '민준이 형아처럼 되고 싶대요. 뭘 시키셨어요?' }
  };
  const SCENE2 = {
    1: { id: 'mom', to: 'mom', t: '"어떻게 다 하세요?"', b: '새로 이사 온 1203호 예린 씨가 떡을 들고 왔다. 우리 집 거실을 둘러보고 말한다. "저희 목표가 딱 이 집이에요. 남들만큼만 살자, 했는데 그 남들이 언니네더라고요." 수진은 뒤로 빨래 더미를 발로 밀었다.', c: [
      { kind: 'keep', l: '"별건 아니에요" 하고 새 커튼을 자랑한다 (-40만)', r: '예린 씨가 커튼 사진을 찍어 갔다. 그 주에 1203호에도 같은 커튼이 걸렸다. 할부는 열두 달이라고 했다.', fx: { cash: -40, repute: 5, stress: { mom: -5 } } },
      { kind: 'cmp', l: '"애 어릴 때 잡아야 해요" 하고 학원을 추천한다', r: '1203호 불이 밤 열 시에도 켜져 있게 되었다. 수진은 작년에 미라 씨가 했던 말투를 자기 목소리로 들었다.', fx: { repute: 3, stress: { mom: 8 }, hurt: { mom: 6 } } },
      { kind: 'ask', l: '빨래 더미를 보여 주며 "커피 마실래요?"라고 한다', r: '예린 씨가 빨래를 보고 울었다. "저만 이런 줄 알았어요." 둘은 양말을 스물한 짝 개었다. 스물한 짝이라 하나가 남았다.', truth: '하루에 어른과 말하는 시간이 3분이다', fx: { stress: { mom: -12 }, need: { mom: { bond: 12 } }, mem: '{m}, 수진은 1203호 예린 씨와 빨래를 갰다. 양말이 하나 남았고 아무도 짝을 찾지 않았다.' } }] },
    4: { id: 'son', to: 'son', t: '형아를 따라 하는 아이', b: '놀이터에서 여섯 살 하람이 민준을 졸졸 따라다닌다. 민준이 앉으면 앉고 한숨 쉬면 한숨을 쉰다. 하람이 묻는다. "형아, 중학생 되면 뭐가 제일 좋아?"', c: [
      { kind: 'keep', l: '"공부 잘하면 다 돼"라고 멋있게 말한다', r: '하람은 그날부터 가방에 돌을 넣고 다녔다. 무거워야 중학생이라고 했다.', fx: { repute: 3, grade: { son: 3 }, stress: { son: 5 } } },
      { kind: 'cmp', l: '"너는 아직 몰라도 돼"라고 한다', r: '하람은 고개를 끄덕였다. 민준은 그 말을 작년까지 제일 싫어했다는 것이 기억났다.', fx: { stress: { son: 6 }, hurt: { son: 6 } } },
      { kind: 'ask', l: '"그네 타면서 생각해 보자"라고 한다', r: '둘은 끝까지 답을 못 찾았다. 하람이 존댓말로 정리했다. "그럼 지금이 제일 좋은 거네요." 민준이 처음으로 어른처럼 웃었다.', truth: '하람의 소원은 형이 생기는 것이다', fx: { stress: { son: -13 }, need: { son: { bond: 14 } }, mem: '{m}, 민준에게 반말을 하던 하람이 존댓말로 말했다. "그럼 지금이 제일 좋은 거네요."' } }] },
    7: { id: 'dad', to: 'dad', t: '계단참의 준호 씨', b: '밤 열한 시, 준호 씨가 계단에 앉아 있다. "형님, 대출은… 언제쯤 끝나요?" 정호는 만기 날짜를 정확히 안다. 정호가 일흔이 넘는 해다. 준호 씨의 눈이 정호의 구두에 멈춰 있다. 닦은 지 오래된 구두다.', c: [
      { kind: 'keep', l: '"금방이야, 금방" 하고 웃는다', r: '준호 씨의 얼굴이 환해졌다. 그 얼굴로 다음 날 은행에 가서 한도를 올렸다고 한다.', fx: { repute: 4, stress: { dad: 9 } } },
      { kind: 'cmp', l: '"그 나이 땐 더 뛰어야지"라고 한다', r: '정호는 집에 와서 양치를 오래 했다. 입에서 예전 부장님 목소리가 났다.', fx: { promo: 1, stress: { dad: 7 }, hurt: { dad: 6 } } },
      { kind: 'ask', l: '옆에 앉아 우리 집 대출 숫자를 말해 준다', r: '준호 씨가 한참 있다가 말했다. "저보다 많네요." 둘은 웃다가 센서등이 꺼질 때마다 팔을 흔들었다. 불은 여섯 번 켜졌다.', truth: '집에 들어가기 전에 계단에서 20분을 쉰다', fx: { repute: -1, stress: { dad: -14 }, need: { dad: { bond: 12 } }, mem: '{m}, 정호는 계단에서 준호 씨에게 대출 총액을 말했다. 센서등이 꺼질 때마다 둘이 같이 팔을 흔들었다.' } }] },
    10: { id: 'dau', to: 'dau', t: '3층에서 온 연락', b: '3층으로 이사 간 지안에게서 1년 만에 연락이 왔다. "나 학교 그만 다닐까 봐." 명문대 점퍼를 입은 프로필 사진은 그대로다. 미라 씨는 모른다고 한다.', c: [
      { kind: 'keep', l: '"거길 왜 그만둬?"라고 답한다', r: '읽음 표시가 뜨고 답이 없었다. 서연은 보낸 말을 지우려고 했는데 5분이 지나 있었다.', fx: { grade: { dau: 3 }, stress: { dau: 9 }, hurt: { dau: 4 } } },
      { kind: 'cmp', l: '수진에게 "지안이도 힘들대"라고 말한다', r: '수진이 말했다. "거봐, 너는 나은 거야." 서연은 그런 말을 들으려고 한 얘기가 아니었다.', fx: { stress: { dau: 7, mom: -4 }, hurt: { dau: 9 } } },
      { kind: 'ask', l: '떡볶이를 들고 3층으로 내려간다 (-2만)', r: '문을 연 지안은 울다가 웃었다. 새벽 두 시까지 학교 얘기만 빼고 다 했다. 미라 씨가 방문 앞에 물 두 잔을 놓고 갔다. 묻지 않고.', truth: '하고 싶은 것을 이제 찾기 시작했다', fx: { cash: -2, stress: { dau: -15 }, need: { dau: { bond: 16 } }, hurt: { dau: -6 }, mem: '{m}, 서연과 지안은 3층에서 새벽까지 떡볶이를 먹었다. 학교 얘기는 하나도 안 했다.' } }] }
  };
  const TAG2 = { keep: ['잘사는 척하기', '평판을 지킨다. 저쪽도 무리해서 따라온다'], cmp: ['훈수 두기', '어른이 된 기분이 든다. 어디서 듣던 말투다'], ask: ['솔직하게 말하기', '속사정을 나누면 이웃 평균이 덜 무섭다'] };
  let SCENE = SCENE1;
  G.RTAG = TAG1; G.rivalScene = m => SCENE[m];
  G.RIVAL = FIRST; for (const id in FIRST) FIRST[id].tag = '1203호';
  G.RIVALYEAR = y => { G.RIVAL = y > 1 ? SECOND : FIRST; SCENE = y === 1 ? SCENE1 : y === 2 ? SCENE2 : {}; G.RTAG = y > 1 ? TAG2 : TAG1; for (const id of G.IDS) if (y > 1) SECOND[id].age = { dad: 34, mom: 33, dau: 19, son: 6 }[id] + y - 2;
    if (y > 1) for (const [id, t] of Object.entries({ dad: ['대리 7년 차, 신혼 대출 30년', '과장 1년 차, 대출 29년', '과장 2년 차, 대출 28년'], mom: ['육아휴직 중, 복직 미정', '복직했다, 하원은 할머니가', '팀에서 제일 먼저 뛰어나가는 사람'], dau: ['명문대 입학, 전공은 엄마가 골랐다', '명문대 휴학, 사유는 "개인 사정"', '복학, 이번 전공은 직접 골랐다'], son: ['유치원 형님반', '초등학교 1학년, 학원 셋', '초등학교 2학년, 학원 다섯'] })) SECOND[id].look = [t[y - 2]]; };

  G.initRival = S => { S.rival = S.rival || { seen: {}, truth: {}, know: 0, keep: 0, cmp: 0, over: {} }; return S; };
  const fill = G.fillOld; G.fillOld = S => G.initRival(fill(S));
  const fresh = G.newGame; G.newGame = () => G.initRival(fresh());

  G.rivalLook = id => { const l = G.RIVAL[id].look; return l.length > 1 && G.S.month >= l[1] ? l[2] : l[0]; };
  // 따라 사면 그쪽도 따라 산다. 속사정을 알면 비교가 덜 아프다
  const avg = G.avg; G.avg = () => { const R = G.S.rival; return avg() + (R ? Math.round(R.keep * 1.5 - R.know * 1.5) : 0); };

  G.chooseRival = i => {
    const S = G.S, R = S.rival, q = S.queue.shift(), e = SCENE[q.m], c = e.c[i], fx = Object.assign({}, c.fx), face = Math.round(G.face());
    if (fx.mem) fx.mem = fx.mem.replace('{m}', G.mlabel());
    G.log('sys', `${G.RIVAL[e.id].tag} · ${e.t}: ${c.l}`); R.seen[q.m] = c.kind; if (c.truth) R.truth[e.id] = c.truth;
    const eff = G.fxDiff(() => G.applyFx(fx));
    if (c.kind === 'ask') R.know++; else R[c.kind]++;
    if (c.kind === 'cmp' && G.isKid(e.to)) S.people[e.to].heard++; // 수능 날 머릿속에서 다시 들린다
    const d = Math.round(G.face()) - face; if (d) eff.push({ t: `체면 ${d > 0 ? '+' : ''}${d}`, good: d > 0 });
    if (c.kind === 'ask') eff.push({ t: `${G.RIVAL[e.id].tag}의 속사정`, good: true });
    S.queue.unshift({ kind: 'result', t: e.t, b: c.r, rival: e.id, truth: c.truth, eff });
  };

  /* 마지막 달: 1203호가 이사를 간다 */
  const leave = () => {
    const R = G.S.rival, a = R.know;
    return a >= 4 ? '이삿짐 트럭이 왔다. 1203호 네 식구가 떡을 들고 서 있다. 미라 씨가 말했다. "저희 3층으로 가요. 같은 동 3층이요." 네 사람이 다 웃고 있었다. 사진은 아무도 찍지 않았다.\n\n강석 씨가 덧붙였다. "우리 집에서는 늘 그 댁 얘기를 했어요. 그 댁은 저녁에 불이 다 켜져 있다고요."'
      : a >= 2 ? '이삿짐 트럭이 왔다. 단톡방에는 "더 넓은 곳으로 가요"라고 올라왔다. 미라 씨가 엘리베이터에서 수진에게만 말했다. "사실 좁은 데로 가요." 그러고는 조금 웃었다.\n\n"그래도 그 댁은 물어봐 줬잖아요."'
        : '이삿짐 트럭이 왔다. 단톡방에는 "더 넓은 곳으로 가요"라고 올라왔다. 좋아요가 88개 달렸다. 분리수거장에 대리석 조각과 영재원 현수막이 나와 있었다.\n\n어디로 갔는지는 아무도 모른다. 다음 1203호가 벌써 궁금하다.';
  };
  const next = G.nextMonth; G.nextMonth = () => {
    const S = G.S, m0 = S.month; next(); if (S.month === m0) return; const R = S.rival, e = SCENE[S.month];
    if (e && !R.seen[S.month]) S.queue.push({ kind: 'rival', m: S.month, id: e.id, t: e.t });
    if (S.month === 11 && (S.year || 1) === 1) { S.queue.push({ kind: 'result', t: '1203호의 이사', b: leave(), rival: 'mom', eff: [] }); if (R.know >= 4) G.remember('2월, 1203호가 이사 가는 날 여덟 명이 계단에 앉아 떡을 먹었다. 층수를 묻는 사람은 없었다.', 'rivalbye'); }
    for (const id of G.IDS) if (!R.over[id] && G.rungOf(id) >= G.RIVAL[id].rung) { R.over[id] = 1; S.repute += 1; G.log('chat', G.RIVAL[id].over, { g: G.RIVAL[id].tag, like: 3 }); }
  };

  const rec = G.records; G.records = () => {
    const S = G.S, R = S.rival, r = rec(), over = Object.keys(R.over).length, out = [];
    r.pub.push([(S.year || 1) > 1 ? '옆집이 부러워하는 사람' : '1203호보다 앞선 사람', over ? `${over}명` : '없음']);
    for (const id of G.IDS) out.push(`${G.RIVAL[id].full}, ${R.truth[id] ? R.truth[id] + '.' : `${G.rivalLook(id)}. 그 이상은 모른다.`}`);
    if ((S.year || 1) > 1) { if (R.keep + R.cmp) out.push(`우리 집 얘기 때문에 1203호가 다툰 날이 ${R.keep + R.cmp}번 있었다. 벽이 얇아서 들렸다.`); } else if (R.cmp) out.push(`1203호 얘기로 식구를 나무란 달이 ${R.cmp}번 있었다. 1203호에서도 우리 집 얘기로 같은 일이 있었다.`);
    r.rival = out; return r;
  };
})();
