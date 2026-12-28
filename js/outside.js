/* 남들만큼 — 가족이 밖에서 겪는 일. 이틀이나 사흘에 하나씩, 집 화면에는 보이지 않던 시간이 열린다
   at: 시각, plan: 그 일과를 골랐을 때만, end: 주말에만(집에 있던 사람은 잠깐 나갔다 온다), snd: 소리 */
(function () {
  G.OUT = {
    dad: [
      { key: 'dad1', img: 'img/out/dad1.jpg', t: '부장님의 골프 이야기', at: 10.5, where: '회사 회의실', snd: ['page', 'cough'], b: '주간 회의 40분 중 38분이 부장님의 주말 골프였다. 아직 7번 홀이다. 부장님이 정호를 보며 말을 멈췄다. 반응할 차례다.', c: [
        { l: '박수를 치며 "나이스 샷"을 외친다', r: '부장님이 정호를 "말이 통하는 사람"이라고 불렀다. 정호는 골프채를 잡아 본 적이 없다.', fx: { promo: 2, stress: { dad: 9 } } },
        { l: '"안건으로 돌아갈까요?"', r: '회의가 2분 만에 끝났다. 동료들이 복도에서 엄지를 들었다. 부장님만 안 들었다.', fx: { promo: -1, stress: { dad: -9 }, need: { dad: { bond: 10 } } } },
        { l: '수첩에 장보기 목록을 적는다', r: '부장님은 메모하는 자세를 칭찬했다. 두부, 대파, 식용유.', fx: { promo: 1, stress: { dad: -3, mom: -5 } } }] },
      { key: 'dad2', img: 'img/out/dad2.jpg', t: '신입의 칼퇴', at: 17.6, where: '사무실', snd: ['open', 'cough'], b: '6시 정각, 신입이 가방을 메고 일어났다. "먼저 들어가겠습니다." 부장님이 정호를 본다. 요즘 애들 관리 좀 하라는 눈이다.', c: [
        { l: '"잠깐 앉아 봐. 나 때는 말이야"', r: '25분을 말했다. 신입은 고개를 스물다섯 번 끄덕였다. 다음 날 사내 게시판에 "나때 차장" 글이 올라왔다.', fx: { promo: 2, repute: -2, stress: { dad: 4 } } },
        { l: '"조심히 들어가"', r: '신입이 엘리베이터 앞에서 돌아와 비타민 음료를 놓고 갔다. 부장님은 정호의 이름 옆에 무언가를 적었다.', fx: { promo: -1, stress: { dad: -8 }, need: { dad: { bond: 14 } } } },
        { l: '신입을 따라 같이 나간다', r: '6시의 하늘은 아직 밝았다. 19년 동안 몰랐던 정보다.', fx: { promo: -2, stress: { dad: -16 }, need: { dad: { solo: 12 } }, mem: '{m}, 정호가 신입을 따라 정시에 퇴근했다. 해가 떠 있는 퇴근길은 처음이라 두 번 돌아봤다.' } }] },
      { key: 'dad3', img: 'img/out/dad3.jpg', t: '점심값 계산', at: 12.2, where: '회사 앞 백반집', snd: ['slurp', 'coins'], b: '후배 넷과 점심을 먹었다. 계산대 앞에서 모두가 갑자기 신발 끈을 묶기 시작했다. 다 슬리퍼였다.', c: [
        { l: '"내가 살게" (-6만)', r: '"잘 먹었습니다!" 네 명의 합창을 들었다. 이달 정호의 용돈은 이 노래로 끝났다.', fx: { cash: -6, promo: 1, stress: { dad: 3 }, need: { dad: { bond: 16 } } } },
        { l: '"각자 계산하자"', r: '3초의 정적이 흘렀다. 그 뒤로 점심 약속이 줄었다. 혼자 먹는 국밥은 생각보다 뜨겁고 좋았다.', fx: { stress: { dad: -5 }, need: { dad: { solo: 18, bond: -8 } } } }] },
      { key: 'dad4', img: 'img/out/dad4.jpg', t: '단톡방에 잘못 보낸 메시지', at: 15.1, where: '회사 자리', snd: ['ping', 'gasp'], b: '"부장 또 시작이다 ㅋㅋ"를 동기방이 아니라 부서 전체방에 보냈다. 읽지 않은 사람 14명. 숫자가 줄고 있다.', c: [
        { l: '바로 지운다', r: '"메시지가 삭제되었습니다"가 남았다. 내용보다 그 한 줄이 더 많은 상상을 낳았다.', fx: { stress: { dad: 15 }, promo: -1 } },
        { l: '"부장님 또 시작이십니다. 열정이!"라고 잇는다', r: '부장님이 하트를 눌렀다. 동기들은 정호를 생존 교과서라고 불렀다.', fx: { promo: 2, stress: { dad: 6 } } },
        { l: '직접 가서 사과한다', r: '부장님이 한참 웃더니 말했다. "나도 전무 욕하다 걸린 적 있어." 그날 처음으로 둘은 사람 얘기를 했다.', fx: { stress: { dad: -6 }, need: { dad: { bond: 18 } } } }] },
      { key: 'dad5', img: 'img/out/dad5.jpg', t: '거래처의 "을" 체험', at: 16.1, where: '거래처 로비', snd: ['page', 'cough'], b: '거래처 대리가 정호를 로비에 50분째 세워 두었다. 대리는 스물아홉이다. 나와서 첫마디가 "아, 오셨어요?"다.', c: [
        { l: '웃으며 단가를 깎아 준다', r: '계약을 지켰다. 허리는 90도까지 굽는다는 걸 확인했다. 도수치료는 45도부터 권한다.', fx: { cash: 30, promo: 2, stress: { dad: 14 } } },
        { l: '"저희도 이 가격은 어렵습니다"', r: '대리가 놀란 얼굴로 원래 가격에 도장을 찍었다. 말하면 되는 일이었다. 19년 만에 알았다.', fx: { promo: 1, stress: { dad: -10 }, mem: '{m}, 정호가 거래처에서 "어렵습니다"라고 말했다. 돌아오는 지하철에서 그 말을 세 번 더 연습했다.' } }] },
      { key: 'dad6', img: 'img/out/dad6.jpg', t: '2차는 노래방', at: 21, plan: ['over', 'drink'], where: '회사 근처 노래방', snd: ['laugh', 'clink'], b: '일이 끝나자 부장님이 노래방으로 향했다. 마이크가 정호 앞에 놓였다. 예약곡은 이미 세 곡, 전부 부장님 것이다.', c: [
        { l: '탬버린을 든다', r: '두 시간 동안 박자를 지켰다. 부장님은 정호를 분위기 메이커라고 했다. 손목이 분위기를 기억한다.', fx: { promo: 3, stress: { dad: 11 }, need: { dad: { sleep: -8 } } } },
        { l: '젊을 때 부르던 노래를 진심으로 부른다', r: '1절이 끝났을 때 아무도 휴대폰을 보지 않았다. 신입이 물었다. "차장님, 원래 꿈이 뭐였어요?"', fx: { stress: { dad: -15 }, need: { dad: { bond: 15 } }, mem: '{m}, 정호는 노래방에서 스무 살 때 노래를 불렀다. 끝나고도 마이크를 바로 놓지 못했다.' } },
        { l: '"집에 일이 있어서"', r: '집에 일은 없었다. 집이 일이었다. 그래도 막차는 앉아서 탔다.', fx: { promo: -1, stress: { dad: -6 }, need: { dad: { sleep: 8 } } } }] },
      { key: 'dad7', img: 'img/out/dad7.jpg', t: '마트에서 만난 동창', at: 11.4, end: 1, errand: '마트', where: '마트 주류 코너', snd: ['open', 'fakelaugh'], b: '고등학교 동창이 수입 와인을 카트에 담고 있었다. 정호의 카트에는 1+1 만두가 있다. "야, 박정호! 너 요즘 뭐 해?"', c: [
        { l: '"나야 뭐, 이사 준비하지"', r: '이사(理事)로 들었는지 이사(移徙)로 들었는지 동창은 묻지 않았다. 와인도 한 병 샀다.', fx: { cash: -5, repute: 3, stress: { dad: 9 } } },
        { l: '"똑같지. 만두 사러 왔어"', r: '동창이 와인을 내려놓고 만두를 담았다. "사실 이거 장모님 드릴 거야. 나도 이거 좋아해."', fx: { stress: { dad: -11 }, need: { dad: { bond: 14 } } } },
        { l: '냉동 코너로 숨는다', r: '냉동 피자 앞에서 7분을 서 있었다. 아이스크림을 사 갔더니 아이들이 좋아했다.', fx: { cash: -2, stress: { dad: 5, son: -6, dau: -4 } } }] },
      { key: 'dad8', img: 'img/out/dad8.jpg', t: '주차장 문콕', at: 13.4, end: 1, errand: '세차장', where: '지하 주차장', snd: ['hit', 'gasp'], b: '차 문을 열다가 옆 수입차에 콕, 닿았다. 쌀알만 한 자국이 남았다. 아무도 못 봤다. 블랙박스 불빛이 깜빡인다.', c: [
        { l: '연락처를 남긴다', r: '차주가 전화로 말했다. "연락 주신 분은 처음이에요. 됐어요." 다음 날 문에 귤 한 봉지가 걸려 있었다.', fx: { repute: 4, stress: { dad: -5 }, need: { dad: { food: 6 } } } },
        { l: '침을 묻혀 닦아 보고 그냥 간다', r: '3일 동안 엘리베이터가 열릴 때마다 심장이 내려앉았다. 결국 전화가 왔다. 수리비 40만.', fx: { cash: -40, repute: -4, stress: { dad: 14 } } }] }
    ],
    mom: [
      { key: 'mom1', img: 'img/out/mom1.jpg', t: '재계약 서류', at: 11, where: '회사 인사팀', snd: ['page', 'stamp'], b: '인사팀이 재계약서를 내밀었다. 11개월짜리다. 12개월이면 퇴직금이 생기기 때문이다. "저희도 수진 씨랑 오래가고 싶어요." 네 번째 듣는 말이다.', c: [
        { l: '서명한다', r: '도장이 마르기도 전에 일이 넘어왔다. 오래가고 싶다는 말은 11개월마다 갱신된다.', fx: { cash: 20, career: 1, stress: { mom: 12 } } },
        { l: '"12개월로 고쳐 주세요"', r: '담당자가 전화를 세 통 하더니 숫자를 고쳤다. 이렇게 되는 거였다. 화장실에서 수진은 거울을 보고 조금 웃었다.', fx: { cash: 35, career: 3, stress: { mom: -10 }, mem: '{m}, 수진이 계약서의 11을 12로 고쳤다. 숫자 하나를 바꾸는 데 4년이 걸렸다.' } },
        { l: '생각해 보겠다고 한다', r: '저녁 내내 생각했다. 생각할 시간이 있는 사람은 회사뿐이었다.', fx: { stress: { mom: 7 }, need: { mom: { solo: 8 } } } }] },
      { key: 'mom2', img: 'img/out/mom2.jpg', t: '생일 케이크 값', at: 15.2, where: '회사 탕비실', snd: ['coins', 'fakelaugh'], b: '팀장 생일이라고 한 사람당 2만 원씩 걷는다. 수진의 생일은 지난주였다. 아무도 몰랐고, 수진도 말하지 않았다.', c: [
        { l: '2만 원을 낸다', r: '가장 작은 조각을 받았다. 접시는 수진이 씻었다. 초 하나를 몰래 챙겼다.', fx: { cash: -2, stress: { mom: 9 }, hurt: { mom: 4 } } },
        { l: '"저도 지난주였어요"', r: '정적 뒤에 누가 초를 다시 꽂았다. 팀장이 말했다. "그럼 같이 끄죠." 수진은 소원을 빌 시간이 모자랐다.', fx: { stress: { mom: -13 }, need: { mom: { bond: 18, food: 8 } }, mem: '{m}, 수진은 회사에서 남의 케이크에 제 초를 하나 꽂았다. 일주일 늦은 생일이었다.' } }] },
      { key: 'mom3', img: 'img/out/mom3.jpg', t: '"여사님"', at: 10.2, where: '물류회사 사무실', snd: ['ping', 'tsk'], b: '새로 온 스물여섯 살 주임이 수진을 "여사님"이라고 부른다. 다른 직원은 모두 "대리님", "주임님"이다. 수진은 이 일을 6년째 하고 있다.', c: [
        { l: '"이수진 씨라고 불러 주세요"', r: '주임의 귀가 빨개졌다. 오후에 메신저가 왔다. "수진 님, 송장 처리 좀 가르쳐 주실 수 있을까요?"', fx: { career: 2, stress: { mom: -11 }, need: { mom: { bond: 10 } } } },
        { l: '웃고 넘긴다', r: '퇴근길 버스 창문에 비친 사람을 보며 여사님, 하고 불러 봤다. 아무도 대답하지 않았다.', fx: { stress: { mom: 10 }, hurt: { mom: 3 } } },
        { l: '"네, 도련님"', r: '사무실 전체가 3초 멈췄다가 터졌다. 호칭은 그날로 정리되었다.', fx: { stress: { mom: -15 }, repute: -1 } }] },
      { key: 'mom4', img: 'img/out/mom4.jpg', t: '보건실에서 온 전화', at: 13.6, where: '회사 창고', snd: ['phone', 'gasp'], b: '민준이 열이 38도라고 보건 선생님이 전화했다. 비상 연락처 1번은 엄마다. 2번 아빠는 회의 중이다. 회의는 늘 있다.', c: [
        { l: '반차를 내고 달려간다', r: '민준은 이마에 손을 올리자마자 잠들었다. 반차 사유 칸에는 "개인 사정"이라고 적었다. 개인이 누구인지는 묻지 않았다.', fx: { cash: -12, career: -1, stress: { mom: 6, son: -14 }, hurt: { son: -8 }, need: { son: { bond: 18 }, mom: { bond: 8 } } } },
        { l: '정호에게 "이번엔 당신이 가"라고 한다', r: '정호는 학교 정문을 못 찾아 한 바퀴를 돌았다. 민준이 말했다. "아빠가 온 거 처음이야." 정호는 그 말을 오래 들고 다녔다.', fx: { promo: -1, stress: { mom: -8, dad: 6, son: -10 }, need: { son: { bond: 16 }, dad: { bond: 16 } }, mem: '{m}, 정호가 처음으로 민준을 보건실에서 데려왔다. 정문은 후문 반대편에 있었다.' } },
        { l: '"조금만 누워 있으라고 해 주세요"', r: '퇴근까지 시계를 41번 봤다. 민준은 "괜찮았어"라고 했다. 누구한테 배운 말인지 알 것 같았다.', fx: { stress: { mom: 13, son: 8 }, hurt: { son: 7 } } }] },
      { key: 'mom5', img: 'img/out/mom5.jpg', t: '남의 실수', at: 16.2, where: '물류 창고', snd: ['slam', 'page'], b: '제주로 갈 상자 300개가 파주로 갔다. 송장을 바꾼 건 과장인데, 과장이 수진을 보며 말했다. "수진 씨가 확인을 했어야지."', c: [
        { l: '"제가 다시 볼게요"', r: '두 시간 만에 300개를 다 찾았다. 과장은 보고서에 "신속한 대처"라고 적었다. 주어는 과장이었다.', fx: { cash: 8, career: 1, stress: { mom: 14 } } },
        { l: '송장 기록을 화면에 띄운다', r: '작성자 이름이 크게 떴다. 과장이 헛기침을 했다. 정호의 헛기침과 음이 같았다.', fx: { career: 2, stress: { mom: -9 }, need: { mom: { bond: -5 } } } }] },
      { key: 'mom6', img: 'img/out/mom6.jpg', t: '학부모 모임의 정보', at: 19.6, plan: ['meet'], where: '학교 앞 브런치 카페', snd: ['clink', 'fakelaugh'], b: '의대 보낸 엄마가 목소리를 낮췄다. "이거 진짜 아무한테도 말 안 했는데." 테이블의 여섯 명이 동시에 의자를 당겼다. 소수정예 특강, 첫 달 60만 원이다.', c: [
        { l: '바로 등록한다 (-60만)', r: '강의실에는 40명이 있었다. 소수정예의 소수는 전국 기준이었다. 성적은 조금 올랐다.', fx: { cash: -60, grade: { dau: 7 }, stress: { dau: 8, mom: 4 } } },
        { l: '"저희 애는 좀 쉬게 하려고요"', r: '테이블이 조용해졌다. 집에 가는 길에 두 엄마가 따로 문자를 보냈다. "사실 저도 그러고 싶어요."', fx: { repute: -2, stress: { mom: -10, dau: -8 }, need: { mom: { bond: 12 } } } },
        { l: '계산서를 먼저 집는다 (-14만)', r: '"어머, 왜 그러세요"를 여섯 번 들었다. 말리는 손은 하나도 없었다.', fx: { cash: -14, repute: 4, stress: { mom: 5 } } }] },
      { key: 'mom7', img: 'img/out/mom7.jpg', t: '시식 코너', at: 11.6, end: 1, errand: '마트', where: '마트 시식 코너', snd: ['open', 'chew'], b: '이쑤시개에 꽂힌 만두를 먹었다. 맛있다. 시식대 직원이 고개를 들었는데, 예전 회사 동기다. 그쪽은 정규직이었다.', c: [
        { l: '"어머, 오랜만이다!" 하고 두 봉지 산다', r: '둘은 만두가 식는 줄도 모르고 떠들었다. 직원이 말했다. "여기 온 뒤로 이렇게 웃은 거 처음이야."', fx: { cash: -3, stress: { mom: -13 }, need: { mom: { bond: 20, food: 8 } } } },
        { l: '못 알아본 척 지나간다', r: '집에 와서야 동기도 못 알아본 척했다는 걸 깨달았다. 서로 배려가 깊었다.', fx: { stress: { mom: 8 }, need: { mom: { solo: 6 } } } }] },
      { key: 'mom8', img: 'img/out/mom8.jpg', t: '중고 거래', at: 14.2, end: 1, errand: '중고 거래', where: '단지 정문 앞', snd: ['ping', 'coins'], b: '서연이 어릴 때 쓰던 피아노 의자를 4만 원에 내놓았다. 나온 사람은 배가 부른 젊은 부부다. "혹시 네고 되나요?"', c: [
        { l: '4만 원을 다 받는다', r: '돈은 관리비로 나갔다. 빈자리에는 먼지가 네모나게 남아 있었다.', fx: { cash: 4, stress: { mom: 4 } } },
        { l: '그냥 준다', r: '"좋은 소리 많이 들으세요." 의자 뚜껑 안쪽에 서연이 적어 둔 "엄마 최고"를 사진으로 찍어 두었다.', fx: { repute: 2, stress: { mom: -12 }, need: { mom: { bond: 12 } }, hurt: { dau: -4 }, mem: '{m}, 피아노 의자가 새 집으로 갔다. 뚜껑 안쪽의 "엄마 최고"는 수진의 휴대폰에 남았다.' } },
        { l: '의자에 앉아 본 뒤 안 판다고 한다', r: '부부에게 귤을 쥐여 보냈다. 의자는 다시 베란다로 갔다. 아무도 피아노를 치지 않지만 아무도 묻지 않았다.', fx: { stress: { mom: -5 }, repute: -1 } }] }
    ],
    dau: [
      { key: 'dau1', img: 'img/out/dau1.jpg', t: '모의고사 성적표', at: 10.1, where: '교실', snd: ['page', 'gasp'], b: '성적표가 뒤집힌 채 돌아왔다. 옆자리 친구가 물었다. "몇 등급이야?" 묻는 사람은 이미 자기 것을 확인한 얼굴이다.', c: [
        { l: '보여 준다', r: '친구가 한숨을 쉬었다. 서연이 더 잘 봐서인지 못 봐서인지는 끝까지 알려 주지 않았다.', fx: { stress: { dau: 8 }, grade: { dau: 3 } } },
        { l: '종이비행기를 접는다', r: '비행기는 창밖으로 나가 화단에 앉았다. 세 명이 따라 접었다. 담임은 창문을 닫으며 조금 웃었다.', fx: { stress: { dau: -14 }, grade: { dau: -2 }, need: { dau: { bond: 14 } } } },
        { l: '오답부터 본다', r: '점심시간이 사라졌다. 틀린 문제 셋은 아는 문제였다. 그게 제일 분했다.', fx: { stress: { dau: 9 }, grade: { dau: 7 }, need: { dau: { food: -10 } } } }] },
      { key: 'dau2', img: 'img/out/dau2.jpg', t: '옥상 계단의 친구', at: 12.8, where: '학교 옥상 계단', snd: ['open', 'sob'], b: '친구가 옥상 문 앞 계단에 앉아 울고 있다. "나 그만하고 싶어." 5교시 종까지 4분 남았다. 5교시는 수학이다.', c: [
        { l: '옆에 앉는다', r: '수업 한 시간을 통째로 빠졌다. 둘은 별말을 하지 않았다. 친구는 그날 이후로 서연의 자리에 초콜릿을 놓았다.', fx: { grade: { dau: -4 }, stress: { dau: -10 }, need: { dau: { bond: 24 } }, mem: '{m}, 서연은 수학 시간 대신 계단에 앉아 있었다. 결석 사유는 "배탈"이라고 적었다.' } },
        { l: '선생님을 모셔 온다', r: '상담 선생님이 담요를 들고 달려왔다. 친구는 며칠 뒤 말했다. "그때 불러 줘서 다행이야."', fx: { stress: { dau: -4 }, need: { dau: { bond: 12 } } } },
        { l: '"이따 얘기하자" 하고 간다', r: '이따는 오지 않았다. 수학 시간 내내 같은 문제를 읽었다. 답은 기억나지 않는다.', fx: { grade: { dau: 2 }, stress: { dau: 13 }, need: { dau: { bond: -10 } } } }] },
      { key: 'dau3', img: 'img/out/dau3.jpg', t: '조별 과제', at: 14.1, where: '교실', snd: ['ping', 'tsk'], b: '네 명이 하는 조별 과제다. 한 명은 "ㅇㅋ"만 보내고, 한 명은 아프고, 한 명은 어제부터 읽지 않는다. 마감은 오늘이다.', c: [
        { l: '혼자 다 한다', r: '만점을 받았다. 네 명 모두 만점이다. "우리 조 최고!"라는 메시지가 처음으로 셋에게서 왔다.', fx: { grade: { dau: 6 }, stress: { dau: 13 } } },
        { l: '발표 자료에서 이름을 뺀다', r: '"ㅇㅋ"가 처음으로 문장을 썼다. "야 이건 아니지." 선생님은 고개를 끄덕였다.', fx: { grade: { dau: 4 }, stress: { dau: -5 }, need: { dau: { bond: -10 } } } }] },
      { key: 'dau4', img: 'img/out/dau4.jpg', t: '담임 상담', at: 15.6, where: '교무실', snd: ['page', 'cough'], b: '담임이 배치표에 자를 댔다. "서연이는 여기… 여기까지는 써 볼 만하고." 자가 멈춘 곳에 서연이 가고 싶은 학과는 없다.', c: [
        { l: '"네" 하고 받아 적는다', r: '상담은 6분 만에 끝났다. 다음 차례가 이미 문 앞에 서 있었다.', fx: { grade: { dau: 3 }, stress: { dau: 9 }, hurt: { dau: 3 } } },
        { l: '"저 식물 연구하고 싶어요"', r: '담임이 자를 내려놓았다. "그런 말을 왜 이제 해." 서랍에서 꺼낸 안내 책자에는 먼지가 앉아 있었다.', fx: { grade: { dau: 4 }, stress: { dau: -11 }, mem: '{m}, 서연이 처음으로 하고 싶은 것을 입 밖에 냈다. 담임은 자를 내려놓았고, 집에는 아직 말하지 않았다.' } },
        { l: '"집에는 말씀하지 말아 주세요"', r: '담임은 알겠다고 했다. 저녁에 수진의 휴대폰으로 상담 결과 알림이 자동 발송되었다.', fx: { stress: { dau: 10, mom: 7 }, hurt: { dau: 4 } } }] },
      { key: 'dau5', img: 'img/out/dau5.jpg', t: '급식실의 빈자리', at: 12.3, where: '급식실', snd: ['dish', 'chew'], b: '같이 먹던 친구가 다른 무리에 앉아 있다. 식판을 든 채로 서 있을 수 있는 시간은 경험상 4초다.', c: [
        { l: '혼자 앉아 천천히 먹는다', r: '생각보다 맛있었다. 7분 만에 먹던 밥을 20분 동안 먹었다. 아무도 쳐다보지 않았다. 그게 놀라웠다.', fx: { stress: { dau: -7 }, need: { dau: { solo: 20, food: 15 } } } },
        { l: '매점으로 간다', r: '빵을 사서 도서관 뒤에서 먹었다. 같은 자리에 먼저 온 애가 있었다. 둘은 빵 봉지를 같이 뜯었다.', fx: { cash: -1, stress: { dau: -4 }, need: { dau: { bond: 14, food: 6 } } } },
        { l: '굶고 단어를 외운다', r: '단어 40개를 외웠다. 5교시에 배에서 난 소리는 41번째 단어였다.', fx: { grade: { dau: 5 }, stress: { dau: 9 }, need: { dau: { food: -20 } } } }] },
      { key: 'dau6', img: 'img/out/dau6.jpg', t: '성적순 자리 배치', at: 19.6, plan: ['acad', 'lib', 'tutor'], where: '학원가', snd: ['page', 'gasp'], b: '학원가의 새 자리표가 벽에 붙었다. 앞줄부터 성적순이다. 서연의 이름은 기둥 뒤에 있다. 기둥에는 "너는 할 수 있다"라고 쓰여 있다.', c: [
        { l: '기둥 뒤에서 이를 간다', r: '석 줄을 앞으로 갔다. 앞줄에 앉은 애가 자리를 옮기며 서연을 봤다. 어디서 본 눈이었다. 어제의 서연이었다.', fx: { grade: { dau: 8 }, stress: { dau: 14 } } },
        { l: '기둥 뒤에서 잔다', r: '아무도 깨우지 않았다. 석 달 만에 가장 깊은 잠이었다. 수업료로 따지면 시간당 3만 원짜리 침대였다.', fx: { grade: { dau: -3 }, stress: { dau: -12 }, need: { dau: { sleep: 18 } } } }] },
      { key: 'dau7', img: 'img/out/dau7.jpg', t: '편의점의 중학교 동창', at: 13.2, end: 1, errand: '편의점', where: '편의점', snd: ['open', 'ping'], b: '계산대에 중학교 때 짝이 서 있다. 특성화고에 갔고 취업이 정해졌다고 한다. "넌 아직 공부해? 대단하다." 놀리는 게 아니라 진심이다.', c: [
        { l: '"부럽다"라고 한다', r: '짝이 삼각김밥을 하나 더 넣어 줬다. "나도 가끔 네가 부러워." 둘은 비긴 걸로 했다.', fx: { stress: { dau: -11 }, need: { dau: { bond: 16, food: 10 } } } },
        { l: '"나도 곧 끝나"라고 한다', r: '나오면서 뭐가 끝나는지 생각했다. 횡단보도 신호가 두 번 바뀌었다.', fx: { stress: { dau: 7 }, grade: { dau: 3 } } }] },
      { key: 'dau8', img: 'img/out/dau8.jpg', t: '서점 문제집 코너', at: 15.2, end: 1, errand: '서점', where: '동네 서점', snd: ['page', 'page'], b: '문제집을 사러 왔는데 발이 시집 앞에 섰다. 얇은 책 한 권이 문제집 반값이다. 손에는 엄마가 준 3만 원이 있다.', c: [
        { l: '문제집을 산다', r: '표지에 "마지막 기회"라고 쓰여 있다. 작년 표지에도 쓰여 있었다.', fx: { cash: -3, grade: { dau: 6 }, stress: { dau: 5 } } },
        { l: '시집을 산다', r: '돌아오는 길에 다 읽었다. 한 줄은 외웠다. 시험에는 안 나온다. 그래서 좋았다.', fx: { cash: -2, stress: { dau: -14 }, need: { dau: { solo: 16 } }, mem: '{m}, 서연은 문제집 값으로 시집을 샀다. 영수증은 버렸고 책갈피는 남겼다.' } },
        { l: '바닥에 앉아 둘 다 읽는다', r: '주인 할아버지가 방석을 가져다줬다. "나도 여기 앉아서 컸어." 3만 원은 그대로 남았다.', fx: { grade: { dau: 2 }, stress: { dau: -8 }, need: { dau: { bond: 8 } } } }] }
    ],
    son: [
      { key: 'son1', img: 'img/out/son1.jpg', t: '장래희망 발표', at: 10.3, where: '초등학교 교실', snd: ['page', 'laugh'], b: '한 명씩 나와 꿈을 발표한다. 의사, 의사, 건물주, 의사. 민준의 차례다. 종이에는 아무것도 못 적었다.', c: [
        { l: '"저도 의사요"', r: '박수를 받았다. 앞의 의사들과 같은 크기였다. 선생님은 표에 의사를 하나 더 그었다.', fx: { repute: 2, stress: { son: 7 }, grade: { son: 2 } } },
        { l: '"아빠가 일찍 오는 집이요"', r: '교실이 조용해졌다. 선생님이 한참 만에 말했다. "선생님도 그게 꿈이야."', fx: { stress: { son: -8, dad: 4 }, need: { son: { bond: 14 } }, hurt: { son: -5 }, mem: '{m}, 민준은 꿈을 "아빠가 일찍 오는 집"이라고 발표했다. 알림장에 적혀 온 그 말을 정호가 두 번 읽었다.' } },
        { l: '"아직 없어요. 찾는 중이에요"', r: '선생님이 제일 솔직하다고 했다. 쉬는 시간에 의사 두 명이 와서 사실 자기들도 없다고 했다.', fx: { stress: { son: -11 }, need: { son: { bond: 12 } } } }] },
      { key: 'son2', img: 'img/out/son2.jpg', t: '"너네 집 몇 층이야?"', at: 13.1, where: '학교 운동장', snd: ['laugh', 'gasp'], b: '새로 온 전학생이 물었다. "너네 집 몇 층이야? 우리 집은 꼭대기." 그네 앞에 있던 애들이 다 민준을 본다.', c: [
        { l: '"우리 집도 거의 꼭대기야"', r: '전학생이 놀러 오겠다고 했다. 민준은 집에 와서 엘리베이터 버튼 숫자를 한참 보고 있었다.', fx: { repute: 1, stress: { son: 11 } } },
        { l: '"계단으로 뛰면 내가 1등이야"', r: '전부 계단으로 달려갔다. 층수는 아무도 다시 묻지 않았다. 민준이 진짜 1등이었다.', fx: { stress: { son: -13 }, need: { son: { bond: 18, food: -8 } } } }] },
      { key: 'son3', img: 'img/out/son3.jpg', t: '마지막 돈가스', at: 12.2, where: '초등학교 급식실', snd: ['dish', 'gasp'], b: '급식 돈가스가 한 장 남았다. 민준의 손이 먼저 닿았다. 뒤에 선 짝은 오늘 아침도 못 먹었다고 했다.', c: [
        { l: '반으로 나눈다', r: '반쪽이 조금 큰 쪽을 짝에게 줬다. 짝은 다음 날 요구르트를 들고 왔다. 국가 간 무역보다 공정했다.', fx: { stress: { son: -9 }, need: { son: { food: 12, bond: 20 } }, mem: '{m}, 마지막 돈가스는 둘로 나뉘었다. 큰 쪽이 어느 쪽이었는지는 민준만 안다.' } },
        { l: '내가 먹는다', r: '맛있었다. 마지막 한 입은 덜 맛있었다. 왜 그런지는 집에 와서 알았다.', fx: { stress: { son: 5 }, need: { son: { food: 25 } } } },
        { l: '가위바위보를 한다', r: '일곱 번을 비겼다. 그사이 선생님이 드셨다.', fx: { stress: { son: -6 }, need: { son: { bond: 12 } } } }] },
      { key: 'son4', img: 'img/out/son4.jpg', t: '새 휴대폰', at: 14, where: '교실 뒤편', snd: ['ping', 'giggle'], b: '반에서 휴대폰을 새로 바꾼 애가 열다섯 명이 됐다. 민준의 것은 아빠가 쓰던 거다. 화면 구석이 거미줄처럼 깨져 있다.', c: [
        { l: '집에 가서 사 달라고 한다 (-70만)', r: '새 휴대폰이 왔다. 사흘 뒤 더 새로운 것이 나왔다. 민준은 그 광고를 새 휴대폰으로 봤다.', fx: { cash: -70, stress: { son: -14, mom: 6, dad: 6 } } },
        { l: '"이거 한정판이야. 스파이더 에디션"', r: '두 명이 믿었고 한 명이 부러워했다. 깨진 곳에 사인펜으로 거미를 그려 넣었다.', fx: { stress: { son: -9 }, need: { son: { bond: 12 } } } },
        { l: '주머니에 넣고 꺼내지 않는다', r: '저녁에 정호가 물었다. "휴대폰 잘 되지?" 민준이 말했다. "응, 완전 잘 돼."', fx: { stress: { son: 10 }, hurt: { son: 5 } } }] },
      { key: 'son5', img: 'img/out/son5.jpg', t: '반장 선거', at: 11.1, where: '초등학교 교실', snd: ['page', 'laugh'], b: '친구가 민준을 반장 후보로 추천했다. 다른 후보는 햄버거를 돌리겠다고 공약했다. 만 열두 살의 선거인데 판세가 이미 기울었다.', c: [
        { l: '피자를 돌리겠다고 맞선다 (-15만)', r: '두 표 차로 이겼다. 엄마 단톡방에 축하가 쏟아졌다. 피자값 영수증도 같이 갔다.', fx: { cash: -15, repute: 4, stress: { son: 6, mom: 5 }, grade: { son: 2 } } },
        { l: '"체육 시간을 안 빼앗기게 할게요"', r: '졌다. 하지만 부반장이 됐다. 그 달에 체육은 한 번도 수학으로 바뀌지 않았다.', fx: { repute: 1, stress: { son: -10 }, need: { son: { bond: 16 } } } },
        { l: '사퇴한다', r: '교실 뒤에서 표를 셌다. 세는 사람이 제일 마음 편하다는 걸 배웠다.', fx: { stress: { son: -4 }, need: { son: { solo: 10 } } } }] },
      { key: 'son6', img: 'img/out/son6.jpg', t: '중3 수학', at: 17.6, plan: ['acad'], where: '수학 학원', snd: ['page', 'yawn'], b: '학원 선생님이 중3 문제집을 나눠 줬다. 민준은 초6이다. 옆자리는 초4인데 고1 것을 풀고 있다. 아무도 이상해하지 않는다.', c: [
        { l: '이해한 척한다', r: '고개를 끄덕이는 기술이 늘었다. 회사에 가면 아주 쓸모 있을 것이다.', fx: { grade: { son: 4 }, stress: { son: 11 } } },
        { l: '"모르겠어요" 손을 든다', r: '교실에서 손이 일곱 개 더 올라왔다. 선생님은 분수부터 다시 시작했다. 초4가 제일 크게 한숨 돌렸다.', fx: { grade: { son: 6 }, stress: { son: -7 }, need: { son: { bond: 10 } } } },
        { l: '여백에 만화를 그린다', r: '주인공은 근의 공식을 무찌르는 용사다. 뒷자리까지 돌았다. 다음 화 요청이 들어왔다.', fx: { grade: { son: -3 }, stress: { son: -13 }, need: { son: { bond: 12 } } } }] },
      { key: 'son7', img: 'img/out/son7.jpg', t: '문구점 뽑기', at: 11.2, end: 1, errand: '문구점', where: '학교 앞 문구점', snd: ['coins', 'open'], b: '문구점 앞 뽑기 기계에 원하던 공룡이 보인다. 주머니에는 일주일 용돈 만 원이 있다. 할머니 주인이 말한다. "그거 잘 안 나와."', c: [
        { l: '나올 때까지 돌린다 (-1만)', r: '같은 지우개가 다섯 개 나왔다. 확률을 학원보다 먼저 몸으로 배웠다.', fx: { cash: -1, stress: { son: 8 }, grade: { son: 3 } } },
        { l: '딱 한 번만 돌린다', r: '공룡이 나왔다. 할머니가 민준보다 크게 소리를 질렀다. 그날 공룡은 식탁 한 자리를 차지했다.', fx: { stress: { son: -15, mom: -3 }, mem: '{m}, 민준이 한 번 만에 공룡을 뽑았다. 공룡은 그날 저녁 식탁의 다섯 번째 식구였다.' } },
        { l: '참고 아이스크림을 네 개 산다', r: '집에 오니 두 개는 녹아 있었다. 녹은 건 자기가 먹겠다고 했다.', fx: { cash: -1, bond: 6, stress: { son: -5, dau: -5, mom: -4, dad: -4 } } }] },
      { key: 'son8', img: 'img/out/son8.jpg', t: '화단의 고양이', at: 14.6, end: 1, errand: '단지 놀이터', where: '아파트 화단', snd: ['giggle', 'gasp'], b: '화단 밑에서 새끼 고양이가 운다. 옆에는 "먹이 주기 금지. 위반 시 방송합니다"라는 팻말이 있다. 고양이는 글을 못 읽는다.', c: [
        { l: '참치 캔을 몰래 따 준다', r: '다음 날 방송이 나왔다. "참치를 주신 주민은 뚜껑을 회수해 주시기 바랍니다." 관리소장이 물그릇을 놓아 두었다.', fx: { cash: -1, repute: -1, stress: { son: -14 }, need: { son: { bond: 14 } } } },
        { l: '경비 아저씨에게 말한다', r: '아저씨는 이미 이름을 지어 놓았다. "관리비"라고 했다. 매달 오니까.', fx: { repute: 1, stress: { son: -11 }, need: { son: { bond: 12 } } } },
        { l: '팻말대로 그냥 간다', r: '집에 와서도 창문을 열어 놓았다. 밤새 소리가 들리는 것 같았다.', fx: { stress: { son: 9 }, need: { son: { sleep: -6 } } } }] }
    ]
  };

  const any = a => a[Math.floor(Math.random() * a.length)], find = k => { for (const id of G.IDS) { const e = G.OUT[id].find(x => x.key === k); if (e) return [id, e]; } };
  G.outside = find;
  const past = () => { try { return JSON.parse(localStorage.getItem('namdeul-out')) || []; } catch (e) { return []; } }; // 지난 판에서 본 이야기는 뒤로 미룬다
  const recall = k => { try { const l = past().filter(x => x !== k); l.push(k); localStorage.setItem('namdeul-out', JSON.stringify(l.slice(-24))); } catch (e) { /* 저장이 막혀 있으면 넘어간다 */ } };

  G.planOutside = () => {
    const S = G.S, week = !G.isWeekend(); S.outSeen = S.outSeen || []; S.out = null;
    if (S.nextOut === undefined) S.nextOut = S.month + (Math.random() < .5 ? 0 : 1);
    if (S.month < S.nextOut) return;
    const seen = id => S.outSeen.filter(k => k.startsWith(id)).length, ok = (id, e) => {
      if (S.outSeen.includes(e.key) || !!e.end === week || (e.plan && !e.plan.includes(S.plan[id]))) return false;
      const seg = S.people[id].segs[0]; return e.end ? !seg || (seg.from < e.at - .2 && seg.to > e.at + .3) : !!seg && seg.from < e.at && seg.to > e.at + .3;
    };
    let l = []; for (const id of G.IDS) for (const e of G.OUT[id]) if (ok(id, e)) l.push([id, e]);
    if (!l.length) return;
    const home = l.filter(([id, e]) => !e.end || !S.people[id].segs.length); if (home.length) l = home;
    const few = Math.min(...l.map(x => seen(x[0]))); l = l.filter(x => seen(x[0]) === few); const old = past(), fresh = l.filter(x => !old.includes(x[1].key)), [id, e] = any(fresh.length ? fresh : l);
    if (e.end && !S.people[id].segs.length) S.people[id].segs.push({ from: e.at - .6, to: e.at + .7, label: e.errand, errand: 1 });
    S.out = { key: e.key, id };
  };
  const day = G.startDay; G.startDay = () => { const r = day(); G.planOutside(); return r; };

  const extra = G.checkExtra; G.checkExtra = () => {
    const S = G.S, o = S.out; if (extra()) return true; if (!o) return false; const e = find(o.key)[1];
    if (S.hour < e.at || !S.people[o.id].away) return false;
    S.out = null; S.outSeen.push(o.key); S.nextOut = S.month + 2 + (Math.random() < .5 ? 1 : 0); recall(o.key);
    S.queue.push({ kind: 'out', key: o.key, id: o.id, t: e.t }); return true;
  };

  const LAB = { sleep: '잠', food: '밥', bond: '정', solo: '혼자' };
  const snap = () => { const S = G.S, o = { 통장: S.cash, 평판: S.repute, '승진 점수': S.promo, '정규직 점수': S.career }; for (const id of G.IDS) { const p = S.people[id], n = G.CAST[id].name; o[n + ' 스트레스'] = p.stress; o[n + ' 서운함'] = p.hurt; if (p.grade != null) o[n + ' 성적'] = p.grade; for (const k in LAB) o[`${n} ${LAB[k]}`] = p.need[k]; } return o; };
  // 어떤 일을 겪고 나서 달라진 수치를 꼬리표로 만든다
  G.fxDiff = run => {
    const S = G.S, a = snap(); run();
    const b = snap(), n = S.queue.filter(x => x.kind === 'break' || x.kind === 'wake').map(x => G.CAST[x.id].name + ' 스트레스'), eff = [];
    for (const k in a) { const d = Math.round(b[k] - a[k]); if (!d || n.includes(k)) continue; const bad = /스트레스|서운함/.test(k); eff.push({ t: `${k} ${d > 0 ? '+' : ''}${d}${k === '통장' ? '만' : ''}`, good: bad ? d < 0 : d > 0 }); }
    return eff;
  };
  G.chooseOut = i => {
    const S = G.S, q = S.queue[0], [id, e] = find(q.key), c = e.c[i]; S.queue.shift(); G.log('sys', `${G.CAST[id].name} · ${e.t}: ${c.l}`);
    const eff = G.fxDiff(() => G.applyFx(c.fx.mem ? Object.assign({}, c.fx, { mem: c.fx.mem.replace('{m}', G.mlabel()) }) : c.fx));
    if (c.fx.mem) eff.push({ t: '기억에 남았다', good: true });
    S.queue.unshift({ kind: 'result', t: e.t, b: c.r, out: q.key, id, eff });
  };
})();
