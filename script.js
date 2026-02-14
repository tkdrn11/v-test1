const questions = [
    {
        q: "데이트 장소를 정할 때 나는?",
        a: "미리 핫플 검색해서 예약까지 완료!",
        b: "그날 기분 따라 끌리는 곳으로 고고!",
        type: "JP"
    },
    {
        q: "오빠에게 선물을 준다면?",
        a: "실용적이고 필요한 물건이 최고지.",
        b: "의미 담긴 손편지와 감성템이 최고지.",
        type: "TF"
    },
    {
        q: "오빠가 나랑 싸우고 속상해하면?",
        a: "왜 그랬는지 차분하게 설명하고 푼다.",
        b: "일단 꼭 안아주며 마음을 풀어준다.",
        type: "TF"
    },
    {
        q: "주말 데이트 약속이 취소된다면?",
        a: "아쉽지만 어쩔 수 없지. 푹 쉬자.",
        b: "시간 붕 떴네.. 당장 친구들에게 연락해 본다.",
        type: "EI"
    },
    {
        q: "오빠가 '나 우울해서 빵 샀어'라고 한다면?",
        a: "무슨 빵 샀어? 맛있겠네.",
        b: "왜 우울해? 무슨 일 있었어? ㅠㅠ",
        type: "TF"
    },
    {
        q: "여행 계획을 세울 때 나는?",
        a: "엑셀로 10분 단위 계획표 작성.",
        b: "대충 지역만 정하고 가서 생각하자.",
        type: "JP"
    },
    {
        q: "만약 오빠쓰가 바퀴벌레로 변한다면?",
        a: "싫지만.. 그래도 애지중지 키운다 ㅠㅠ",
        b: "미안해.. 바퀴벌레는 무리인것같아..",
        type: "F_T"
    },
    {
        q: "로또 1등 당첨된다면?",
        a: "바로 오빠쓰한테 전화해서 자랑하고 반띵한다",
        b: "음.. 일단 비밀로 하고 통장에 고이 모셔둔다.",
        type: "E_I"
    },
    {
        q: "내 절친의 깻잎을 오빠가 떼어준다면?",
        a: "매너 좋네! 아무 생각 없음.",
        b: "뭐야? 굳이? 질투 폭발!!",
        type: "F_T"
    },
    {
        q: "연락 문제, 더 참을 수 없는 것은?",
        a: "24시간 동안 연락 두절 (잠수)",
        b: "24시간 내내 10분 단위로 보고하기 (집착)",
        type: "J_P"
    },
    {
        q: "남사친/여사친 허용 범위는?",
        a: "단둘이 술 마시는 것까지 가능",
        b: "절대 불가. 단둘이 밥 먹는 것도 찜찜함",
        type: "F_T"
    },
    {
        q: "오빠가 나한테 삐졌을 때",
        a: "왜 삐졌는지 이유를 묻고 대화를 시도한다.",
        b: "일단 오빠가 먼저 화해할 때까지 기다린다.",
        type: "TF"
    },
];

const results = {
    "TYPE1": {
        title: "로맨틱한 정열가 🌹",
        img: "🌹",
        desc: "리모니는 사랑에 살고 사랑에 죽는 로맨티시스트! 오빠에게 무한한 애정을 쏟고, 그만큼의 사랑을 받고 싶어해요. 서프라이즈 이벤트를 준비하는 것도, 받는 것도 좋아하죠.",
        tags: ["#사랑꾼", "#이벤트장인", "#질투쟁이"],
        manual: ["사랑한다는 말 하루 3번 필수", "기념일 까먹으면 큰일남", "눈을 맞추고 이야기 들어주세요"],
        stats: { cute: 80, sense: 60, humor: 50 }
    },
    "TYPE2": {
        title: "포근한 힐러 🧸",
        img: "🧸",
        desc: "리모니는 오빠의 마음을 편안하게 해주는 따뜻한 난로 같은 사람이에요. 세심한 배려로 상대를 감동시키고, 갈등보다는 평화를 추구하는 평화주의자랍니다.",
        tags: ["#인간난로", "#배려왕", "#평화주의자"],
        manual: ["힘들 때 조용히 안아주세요", "거짓말하면 상처받아요", "맛있는 거 사주면 기분 풀림"],
        stats: { cute: 70, sense: 90, humor: 40 }
    },
    "TYPE3": {
        title: "스마트한 리더 😎",
        img: "😎",
        desc: "리모니는 연애에서도 문제 해결 능력이 뛰어난 든든한 리더형! 데이트 코스도 척척, 어떤 상황에서도 당황하지 않고 오빠를 이끌어주는 멋진 여자친구!",
        tags: ["#걸크러쉬", "#뇌섹녀", "#해결사"],
        manual: ["답답하게 굴면 화낼 수 있음", "칭찬해주면 더 잘해줌", "가끔은 리드 당하고 싶어함"],
        stats: { cute: 40, sense: 95, humor: 60 }
    },
    "TYPE4": {
        title: "자유로운 영혼 🦋",
        img: "🦋",
        desc: "리모니는 어디로 튈지 모르는 매력의 소유자! 지루한 건 딱 질색, 늘 새로운 데이트와 자극을 찾아다녀요. 오빠와 함께라면 매일이 시트콤!",
        tags: ["#통통튀는매력", "#4차원", "#장꾸"],
        manual: ["집에만 가둬두면 시무룩해짐", "같이 엽기사진 찍어주기", "가끔 혼자만의 시간도 필요함"],
        stats: { cute: 90, sense: 50, humor: 95 }
    }
};

let currentQuestion = 0;

function startQuiz() {
    document.getElementById('intro').classList.remove('active');
    document.getElementById('intro').style.display = 'none';
    document.getElementById('quiz').classList.add('active');
    document.getElementById('quiz').style.display = 'block';
    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('question-text').innerText = q.q;
    document.getElementById('btn-A').innerText = q.a;
    document.getElementById('btn-B').innerText = q.b;

    // Progress Bar
    const percent = ((currentQuestion) / questions.length) * 100;
    document.getElementById('progress').style.width = percent + '%';
}

function nextQuestion(choice) {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showLoading();
    }
}

function showLoading() {
    document.getElementById('quiz').classList.remove('active');
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('loading').classList.add('active');
    document.getElementById('loading').style.display = 'block';

    // Fake analysis text animation
    const loadingTexts = [
        "리모니를 분석 중...",
        "애정도 측정 중... ❤️",
        "상구쓰와의 궁합 계산 중...",
        "결과 도출 완료!"
    ];

    let step = 0;
    const interval = setInterval(() => {
        if (step < loadingTexts.length) {
            document.getElementById('loading-text').innerText = loadingTexts[step];
            step++;
        } else {
            clearInterval(interval);
            showResult();
        }
    }, 800);
}

function showResult() {
    document.getElementById('loading').classList.remove('active');
    document.getElementById('loading').style.display = 'none';
    document.getElementById('result').classList.add('active');
    document.getElementById('result').style.display = 'block';

    // Random result for demo // Logic can be improved to use score
    const types = ["TYPE1", "TYPE2", "TYPE3", "TYPE4"];
    const randomType = types[Math.floor(Math.random() * types.length)];

    const res = results[randomType];
    document.getElementById('result-title').innerText = res.title;
    document.getElementById('result-img').innerText = res.img;
    document.getElementById('result-desc').innerText = res.desc;

    // Update Fun Elements
    // Hashtags
    document.getElementById('result-tag1').innerText = res.tags[0];
    document.getElementById('result-tag2').innerText = res.tags[1];
    document.getElementById('result-tag3').innerText = res.tags[2];

    // Manual
    const manualList = document.getElementById('result-manual');
    manualList.innerHTML = '';
    res.manual.forEach(item => {
        const li = document.createElement('li');
        li.innerText = item;
        manualList.appendChild(li);
    });

    // Stats (Animate bars)
    setTimeout(() => {
        document.getElementById('stat-cute').style.width = res.stats.cute + '%';
        document.getElementById('stat-sense').style.width = res.stats.sense + '%';
        document.getElementById('stat-humor').style.width = res.stats.humor + '%';
    }, 100);

    // Compatibility Logic (Fixed to always be good with 'Warm Healer')
    // User is "Warm Healer" (Type 2).
    // Logic: Whatever Rimoni gets, she matches well with Type 2.
    const compatibilityText = document.getElementById('compatibility-text');

    if (randomType === "TYPE2") {
        compatibilityText.innerHTML = "똑같은 힐러 커플! 서로의 마음을 누구보다 잘 아는 영혼의 단짝이에요. 🧸❤️🧸";
    } else if (randomType === "TYPE1") {
        compatibilityText.innerHTML = "열정적인 장미와 든든한 힐러의 만남! 오빠가 따뜻하게 감싸주는 환상의 케미! 🔥❤️🧸";
    } else {
        compatibilityText.innerHTML = "서로의 부족한 점을 완벽하게 채워주는 천생연분! 오빠가 곁에서 항상 지켜줄게요. 💑";
    }

    // Confetti Effect
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
    }
}

function showLetter() {
    const msg = document.getElementById('special-msg');
    const btn = document.querySelector('.special-btn');
    const bgm = document.getElementById('bgm');

    // Play BGM
    bgm.play();
    bgm.volume = 0.5;

    // Letter Content
    msg.innerHTML = `
        사랑하는 리몬쓰에게 ❤️<br><br>
        하이 리몬쓰 ㅎㅎ<br>
        리모니가 어떤 유형이 나오든,<br>
        나한테는 리모니가 세상에서 제일 예쁘고 소중한 사람이야.<br><br>
        내가 '포근한 힐러'로서 언제나 리모니 곁에서<br>
        따뜻하게 지켜주고 힘이 되어줄게.<br><br>
        우리 앞으로도 지금처럼 알콩달콩 예쁘게 만나자.<br>
        익숙함에 속아 소중함을 잃지말자 리몬쓰!! <br><br>
        526일동안 함께해줘서 고마워 발렌타인 데이 선물이야 ㅎㅎ
        사랑해 리모니! 💕<br>
    `;

    msg.style.display = 'block';
    btn.style.display = 'none';

    // More confetti specifically for the letter
    if (typeof confetti === 'function') {
        var duration = 3000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        var randomInRange = function (min, max) {
            return Math.random() * (max - min) + min;
        };

        var interval = setInterval(function () {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    }
}
