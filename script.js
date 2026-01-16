document.addEventListener('DOMContentLoaded', () => {
    initCosmicBackground();
    initGraph();
    initChatBot();
});

/* --- 1. Refined Background Stars (Simple but elegant) --- */
function initCosmicBackground() {
    const starContainer = document.querySelector('.stars');
    const count = 150;

    // Create static layout for performance, animate opacity
    for (let i = 0; i < count; i++) {
        const d = document.createElement('div');
        const size = Math.random() < 0.9 ? Math.random() * 1.5 : Math.random() * 2.5 + 1;
        d.style.position = 'absolute';
        d.style.left = Math.random() * 100 + '%';
        d.style.top = Math.random() * 100 + '%';
        d.style.width = size + 'px';
        d.style.height = size + 'px';
        d.style.background = '#fff';
        d.style.borderRadius = '50%';
        d.style.opacity = Math.random() * 0.7 + 0.1;

        // Add subtle twinkle
        d.style.transition = `opacity ${Math.random() * 3 + 2}s ease-in-out`;

        setInterval(() => {
            d.style.opacity = Math.random() * 0.7 + 0.1;
        }, Math.random() * 3000 + 2000);

        starContainer.appendChild(d);
    }
}

/* --- 2. Cytoscape Graph (Sophisticated Physics) --- */
let cy;
function initGraph() {
    const elements = [
        // Core Characters
        { data: { id: 'Prince', label: '어린 왕자', type: 'hero' } },
        { data: { id: 'Rose', label: '장미', type: 'love' } },
        { data: { id: 'Fox', label: '여우', type: 'mentor' } },
        { data: { id: 'Snake', label: '뱀', type: 'mystery' } },
        { data: { id: 'Pilot', label: '조종사', type: 'human' } },

        // Planets/Places
        { data: { id: 'B612', label: 'B612', type: 'home' } },
        { data: { id: 'Earth', label: '지구', type: 'place' } },

        // Concepts (Abstract Nodes)
        { data: { id: 'Taming', label: '길들임', type: 'concept' } },
        { data: { id: 'Responsibility', label: '책임', type: 'concept' } },
        { data: { id: 'Invisible', label: '보이지 않는 것', type: 'c_core' } },

        // Edges (Relationships)
        { data: { source: 'Prince', target: 'B612', label: '고향' } },
        { data: { source: 'B612', target: 'Rose', label: '피어남' } },
        { data: { source: 'Prince', target: 'Rose', label: '헌신' } },
        { data: { source: 'Prince', target: 'Earth', label: '여행' } },
        { data: { source: 'Prince', target: 'Fox', label: '만남' } },
        { data: { source: 'Fox', target: 'Taming', label: '가르침' } },
        { data: { source: 'Taming', target: 'Responsibility', label: '수반함' } },
        { data: { source: 'Prince', target: 'Snake', label: '귀환의 열쇠' } },
        { data: { source: 'Fox', target: 'Invisible', label: '비밀' } },
        { data: { source: 'Prince', target: 'Pilot', label: '우정' } }
    ];

    cy = cytoscape({
        container: document.getElementById('cy'),
        elements: elements,
        style: [
            {
                selector: 'node',
                style: {
                    'label': 'data(label)',
                    'color': '#dfe4eb',
                    'font-family': 'Noto Sans KR',
                    'font-size': '12px',
                    'text-valign': 'bottom',
                    'text-halign': 'center',
                    'text-margin-y': 6,
                    'background-color': '#475569',
                    'border-width': 1,
                    'border-color': 'rgba(255,255,255,0.3)',
                    'width': 30,
                    'height': 30,
                    'overlay-opacity': 0
                }
            },
            {
                selector: 'node[type="hero"]',
                style: {
                    'background-color': '#fbbf24', // Gold
                    'width': 50, 'height': 50,
                    'font-size': '14px',
                    'font-weight': 'bold',
                    'border-width': 2,
                    'border-color': '#fff',
                    'shadow-blur': 15,
                    'shadow-color': '#fbbf24'
                }
            },
            {
                selector: 'node[type="love"]',
                style: {
                    'background-color': '#f43f5e',
                    'border-color': '#fda4af',
                    'width': 40, 'height': 40
                }
            },
            {
                selector: 'node[type="mentor"]',
                style: {
                    'background-color': '#d97706', // Orange fox
                    'shape': 'round-rectangle'
                }
            },
            {
                selector: 'node[type="concept"]',
                style: {
                    'background-color': '#8b5cf6', // Violet
                    'shape': 'diamond',
                    'width': 35, 'height': 35,
                    'label': 'data(label)',
                    'font-size': '11px',
                    'color': '#c4b5fd'
                }
            },
            {
                selector: 'node[type="c_core"]',
                style: {
                    'background-color': 'transparent',
                    'border-width': 2,
                    'border-color': '#fff',
                    'shape': 'star',
                    'width': 45, 'height': 45,
                    'content': '✨'
                }
            },
            {
                selector: 'edge',
                style: {
                    'width': 1,
                    'line-color': '#475569',
                    'target-arrow-color': '#475569',
                    'target-arrow-shape': 'vee',
                    'curve-style': 'unbundled-bezier',
                    'control-point-distances': [20, -20],
                    'control-point-weights': [0.25, 0.75],
                    'opacity': 0.4
                }
            },
            {
                selector: 'node:selected',
                style: {
                    'border-width': 3,
                    'border-color': '#38bdf8',
                    'shadow-blur': 20,
                    'shadow-color': '#38bdf8'
                }
            },
            {
                selector: '.highlighted',
                style: {
                    'background-color': '#38bdf8',
                    'line-color': '#38bdf8',
                    'target-arrow-color': '#38bdf8',
                    'opacity': 1,
                    'transition-property': 'background-color, line-color',
                    'transition-duration': '0.5s'
                }
            }
        ],
        layout: {
            name: 'cose',
            animate: true,
            animationDuration: 1000,
            refresh: 20,
            fit: true,
            padding: 60,
            randomize: false,
            componentSpacing: 100,
            nodeRepulsion: 400000,
            edgeElasticity: 100,
            nestingFactor: 5,
        }
    });

    // Interaction: Hover Effect
    const infoOverlay = document.getElementById('node-info');
    const infoTitle = infoOverlay.querySelector('h4');
    const infoDesc = infoOverlay.querySelector('p');

    cy.on('tap', 'node', function (evt) {
        const node = evt.target;

        // Highlight logic
        cy.elements().removeClass('highlighted');
        node.addClass('highlighted');
        node.outgoers().addClass('highlighted');
        node.incomers().addClass('highlighted');

        // Show Info
        const definitions = {
            'Prince': 'B612에서 온 순수한 여행자. 어른들의 세계를 이해하지 못하며, 진정한 의미를 찾아 헤맵니다.',
            'Rose': '왕자의 별에 핀 유일한 꽃. 까칠하고 허영심이 많지만, 왕자가 그녀를 돌본 시간 덕분에 세상에서 유일한 존재가 되었습니다.',
            'Fox': '관계의 미학을 알려준 스승. "길들인다"는 것의 의미와 책임의 무게를 왕자에게 가르쳐 주었습니다.',
            'Snake': '지구로 온 왕자를 다시 별로 돌려보내줄 수 있는 유일한 존재. 죽음과 귀환의 경계에 있습니다.',
            'Taming': '서로에게 시간을 쏟아 관계를 맺는 것. 그로 인해 상대방은 나에게 세상에서 유일한 존재가 됩니다.',
            'Invisible': '"가장 중요한 건 눈에 보이지 않는다"는 이야기의 핵심 메시지입니다.',
            'Responsibility': '길들인 것에 대해서는 영원히 책임을 져야 한다는 여우의 가르침입니다.'
        };

        const desc = definitions[node.id()] || "어린 왕자의 여정에 등장하는 중요한 요소입니다.";

        infoTitle.innerText = node.data('label');
        infoDesc.innerText = desc;
        infoOverlay.classList.add('active');
    });

    cy.on('tap', function (evt) {
        if (evt.target === cy) {
            cy.elements().removeClass('highlighted');
            infoOverlay.classList.remove('active');
        }
    });
}

/* --- 3. Advanced Chatbot Logic --- */
function initChatBot() {
    const chatWindow = document.querySelector('.chat-window');
    const input = document.getElementById('question-input');
    const sendBtn = document.getElementById('send-button');
    const chips = document.querySelectorAll('.chip');
    const typingIndicator = document.querySelector('.typing-indicator');

    // Advanced Content Map
    const responses = [
        {
            keywords: ['안녕', '반가워', '인사'],
            text: "안녕? 나는 B612라는 아주 작은 별에서 왔어. 네 별은 어떤 곳이니?"
        },
        {
            keywords: ['길들임', '길들인다는'],
            text: "여우가 내게 말해줬어. 길들인다는 건 '관계를 맺는다'는 뜻이야. 네가 오후 4시에 온다면, 나는 3시부터 행복해지기 시작하겠지. 그게 바로 길들여지는 기쁨이야."
        },
        {
            keywords: ['중요', '보이지', '눈'],
            text: "비밀 하나를 알려줄게. 아주 간단한 거야. 가장 중요한 건 눈에 보이지 않아. 마음으로 보아야만 해. 너의 장미꽃이 그토록 소중한 이유는 네가 그 장미를 위해 들인 시간 때문이야."
        },
        {
            keywords: ['장미', '꽃'],
            text: "내 장미는 조금 까다로워. '나는 호랑이도 무섭지 않아요'라고 허세를 부리지만, 사실 바람막이가 필요한 여린 친구지. 내가 돌아가서 지켜줘야 해."
        },
        {
            keywords: ['어른', '숫자', '이해'],
            text: "어른들은 숫자를 좋아해. '새로운 친구를 사귀었어'라고 말하면 목소리는 어떤지, 어떤 놀이를 좋아하는지 묻지 않아. 대신 '그 애 아버지는 돈을 얼마나 버니?'라고 묻지. 정말 이상하지?"
        },
        {
            keywords: ['이별', '죽음', '뱀', '떠나'],
            text: "내가 떠나고 나면, 밤하늘의 별을 바라봐. 내가 그 별 중 하나에서 웃고 있을 테니까, 너에겐 모든 별이 웃고 있는 것처럼 보일 거야. 그건 꽤 근사한 선물이 될 거야."
        },
        {
            keywords: ['여우'],
            text: "여우는 내게 세상에서 가장 지혜로운 친구였어. '너는 네가 길들인 것에 대해 영원히 책임이 있어'라는 말을 남겨주었지."
        }
    ];

    const fallbackResponses = [
        "음... 글쎄. 어른들이라면 숫자로 대답했겠지만, 나는 마음으로 대답하고 싶어.",
        "그건 사막에서 우물을 찾는 것만큼 어려운 질문이네.",
        "밤하늘의 별들에게 물어보면 어떤 대답을 들려줄까?",
        "네가 말하는 그 느낌, 왠지 알 것 같아. 장미를 볼 때 느끼는 기분과 비슷할까?"
    ];

    function addMessage(text, type) {
        const div = document.createElement('div');
        div.className = `msg ${type}`;
        div.innerHTML = text;
        chatWindow.appendChild(div);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    function showTyping(callback) {
        typingIndicator.style.display = 'block';
        chatWindow.scrollTop = chatWindow.scrollHeight;

        const delay = Math.random() * 1000 + 1000; // 1~2s natural delay
        setTimeout(() => {
            typingIndicator.style.display = 'none';
            callback();
        }, delay);
    }

    function handleInput(text) {
        if (!text.trim()) return;
        addMessage(text, 'user');
        input.value = '';

        showTyping(() => {
            let matched = responses.find(r => r.keywords.some(k => text.includes(k)));
            let reply = matched ? matched.text : fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
            addMessage(reply, 'bot');
        });
    }

    sendBtn.addEventListener('click', () => handleInput(input.value));

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleInput(input.value);
    });

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            handleInput(chip.innerText);
        });
    });
}
