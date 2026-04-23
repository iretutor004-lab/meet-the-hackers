/* ====================================================
   MEET THE HACKERS - Game Logic
   Gamified Cybersecurity Learning (Module 1.4 & 1.5)
   ==================================================== */

// ==================== GAME DATA ====================
const ATTACKER_TYPES = {
    cybercriminals: {
        id: 'cybercriminals',
        name: 'Cyber Criminals',
        nameTh: 'อาชญากรไซเบอร์',
        icon: '💰',
        color: '#ffcc00',
        description: 'ผู้โจมตีที่มีแรงจูงใจหลักคือผลประโยชน์ทางการเงิน เช่น ขโมยข้อมูลบัตรเครดิต ปล่อยแรนซัมแวร์เรียกค่าไถ่ หรือหลอกลวงออนไลน์',
        shortDesc: 'มุ่งหวังผลประโยชน์ทางการเงิน'
    },
    cyberwarfare: {
        id: 'cyberwarfare',
        name: 'Cyberwarfare',
        nameTh: 'สงครามไซเบอร์',
        icon: '⚔️',
        color: '#ff3355',
        description: 'การโจมตีทางไซเบอร์ในระดับรัฐ เพื่อทำลายหรือสร้างความเสียหายต่อโครงสร้างพื้นฐานสำคัญของประเทศ เช่น ระบบไฟฟ้า ประปา หรือระบบทหาร',
        shortDesc: 'โจมตีโครงสร้างพื้นฐานของชาติ'
    },
    hacktivists: {
        id: 'hacktivists',
        name: 'Hacktivists',
        nameTh: 'แฮกเพื่ออุดมการณ์',
        icon: '✊',
        color: '#00ff88',
        description: 'ผู้โจมตีที่ใช้ทักษะด้านไซเบอร์เพื่อแสดงจุดยืนทางการเมือง สังคม หรือสิ่งแวดล้อม เช่น เจาะเว็บไซต์รัฐบาล หรือเผยแพร่ข้อมูลลับ',
        shortDesc: 'แสดงจุดยืนทางการเมือง/สังคม'
    },
    scriptkiddies: {
        id: 'scriptkiddies',
        name: 'Script Kiddies',
        nameTh: 'แฮกเกอร์มือใหม่',
        icon: '👾',
        color: '#aa66ff',
        description: 'ผู้โจมตีที่มีความรู้น้อย ใช้เครื่องมือหรือสคริปต์สำเร็จรูปที่คนอื่นเขียนไว้ มักทำเพื่อความสนุกหรืออวดอ้าง ไม่มีเป้าหมายชัดเจน',
        shortDesc: 'ใช้เครื่องมือสำเร็จรูป ทำเพื่อสนุก'
    },
    statesponsored: {
        id: 'statesponsored',
        name: 'State-Sponsored',
        nameTh: 'แฮกเกอร์ที่รัฐสนับสนุน',
        icon: '🕵️',
        color: '#ff8800',
        description: 'แฮกเกอร์ที่ได้รับการสนับสนุนจากรัฐบาล มีทรัพยากรมาก มุ่งสอดแนม จารกรรมข้อมูลทางการทูต ความลับทางทหาร หรือทรัพย์สินทางปัญญา',
        shortDesc: 'สอดแนมและจารกรรมโดยรัฐ'
    },
    insiderthreats: {
        id: 'insiderthreats',
        name: 'Insider Threats',
        nameTh: 'ภัยจากภายใน',
        icon: '🐍',
        color: '#ff00aa',
        description: 'บุคลากรภายในองค์กร เช่น พนักงาน ผู้รับเหมา หรืออดีตพนักงาน ที่ใช้สิทธิ์การเข้าถึงเพื่อขโมยข้อมูลหรือทำลายระบบจากภายใน',
        shortDesc: 'บุคลากรภายในองค์กรที่ไม่ซื่อสัตย์'
    }
};

const ROUNDS = [
    {
        name: 'ด่านที่ 1: พื้นฐาน',
        scenarios: [
            {
                id: 's1',
                text: 'กลุ่มแฮกเกอร์ปล่อยแรนซัมแวร์เข้าระบบของโรงพยาบาล ทำให้ข้อมูลผู้ป่วยถูกเข้ารหัส แล้วเรียกค่าไถ่ 5 ล้านบาท เป็น Bitcoin',
                answer: 'cybercriminals',
                explanation: 'การโจมตีด้วย Ransomware เพื่อเรียกค่าไถ่เป็นรูปแบบทั่วไปของ Cyber Criminals ที่มุ่งหวังเงินเป็นหลัก'
            },
            {
                id: 's2',
                text: 'ประเทศ A โจมตีระบบควบคุมโรงไฟฟ้าของประเทศ B จนเกิดไฟดับทั่วเมือง ส่งผลกระทบต่อประชาชนนับล้านคน',
                answer: 'cyberwarfare',
                explanation: 'การโจมตีโครงสร้างพื้นฐานของชาติ (ระบบไฟฟ้า) โดยรัฐอื่น เป็นรูปแบบของ Cyberwarfare (สงครามไซเบอร์)'
            },
            {
                id: 's3',
                text: 'กลุ่ม Anonymous แฮกเว็บไซต์ของรัฐบาลเพื่อประท้วงนโยบายเซ็นเซอร์อินเทอร์เน็ต โดยเปลี่ยนหน้าเว็บเป็นข้อความเรียกร้องเสรีภาพ',
                answer: 'hacktivists',
                explanation: 'การเจาะระบบเพื่อแสดงจุดยืนทางการเมืองและเรียกร้องเสรีภาพ เป็นลักษณะเฉพาะของ Hacktivists'
            },
            {
                id: 's4',
                text: 'เด็กมัธยมดาวน์โหลดโปรแกรมเจาะ Wi-Fi จาก YouTube แล้วลองเจาะรหัส Wi-Fi ของเพื่อนบ้านเพื่ออวดเพื่อนในโรงเรียน',
                answer: 'scriptkiddies',
                explanation: 'Script Kiddies คือผู้ที่ใช้เครื่องมือสำเร็จรูปโดยไม่มีความเข้าใจลึกซึ้ง ทำเพื่อความสนุกหรืออวดอ้าง'
            }
        ]
    },
    {
        name: 'ด่านที่ 2: ระดับกลาง',
        scenarios: [
            {
                id: 's5',
                text: 'กลุ่มแฮกเกอร์ขโมยข้อมูลบัตรเครดิตของลูกค้ากว่า 2 ล้านใบจากเว็บอีคอมเมิร์ซ แล้วนำไปขายในตลาดมืด Dark Web',
                answer: 'cybercriminals',
                explanation: 'การขโมยข้อมูลบัตรเครดิตเพื่อขายในตลาดมืดเป็นอาชญากรรมทางไซเบอร์ที่มุ่งหวังเงินล้วนๆ'
            },
            {
                id: 's6',
                text: 'หน่วยข่าวกรองของประเทศหนึ่งเจาะระบบอีเมลของนักการทูตต่างประเทศอย่างเป็นระบบ เพื่อล้วงความลับทางการเมืองระหว่างประเทศ',
                answer: 'statesponsored',
                explanation: 'การสอดแนมข้อมูลทางการทูตอย่างเป็นระบบ เป็นลักษณะของ State-Sponsored Hackers ที่ได้รับการสนับสนุนจากรัฐบาล'
            },
            {
                id: 's7',
                text: 'กลุ่มนักเคลื่อนไหวด้านสิ่งแวดล้อมเจาะระบบและเผยแพร่เอกสารภายในของบริษัทน้ำมันยักษ์ใหญ่ ที่แสดงให้เห็นว่าบริษัทปกปิดผลกระทบต่อสิ่งแวดล้อม',
                answer: 'hacktivists',
                explanation: 'การเปิดโปงข้อมูลบริษัทที่ทำลายสิ่งแวดล้อมเพื่อประโยชน์ส่วนรวม เป็นรูปแบบของ Hacktivism'
            },
            {
                id: 's8',
                text: 'วิศวกรไอทีที่ถูกเลิกจ้างอย่างไม่เป็นธรรม ใช้รหัสผ่านเดิมที่ยังไม่ถูกเปลี่ยนเข้าสู่ระบบ แล้วลบฐานข้อมูลสำคัญของบริษัทเพื่อแก้แค้น',
                answer: 'insiderthreats',
                explanation: 'อดีตพนักงานที่ใช้สิทธิ์เข้าถึงเดิมเพื่อทำลายระบบจากความไม่พอใจ เป็นตัวอย่างชัดเจนของ Insider Threats'
            }
        ]
    },
    {
        name: 'ด่านที่ 3: ท้าทาย',
        scenarios: [
            {
                id: 's9',
                text: 'มัลแวร์ Stuxnet ถูกออกแบบมาเพื่อทำลายระบบเครื่องหมุนเหวี่ยง (centrifuge) ในโรงงานนิวเคลียร์ของอิหร่าน ทำให้โครงการนิวเคลียร์ล่าช้าไปหลายปี',
                answer: 'cyberwarfare',
                explanation: 'Stuxnet เป็นตัวอย่างที่โด่งดังของ Cyberwarfare ที่มุ่งทำลายโครงสร้างพื้นฐานสำคัญของประเทศเป้าหมาย'
            },
            {
                id: 's10',
                text: 'กลุ่ม APT (Advanced Persistent Threat) แทรกซึมเข้าสู่เครือข่ายของบริษัทเทคโนโลยีชั้นนำ แอบขโมยซอร์สโค้ดและทรัพย์สินทางปัญญาเป็นเวลานานกว่า 2 ปี',
                answer: 'statesponsored',
                explanation: 'APT ที่ขโมยทรัพย์สินทางปัญญาอย่างเป็นระบบเป็นเวลานาน มักเป็นปฏิบัติการของ State-Sponsored Hackers ที่มีทรัพยากรจำนวนมาก'
            },
            {
                id: 's11',
                text: 'ผู้ดูแลระบบฐานข้อมูลแอบคัดลอกข้อมูลลูกค้าทั้งหมดก่อนลาออกไปทำงานกับบริษัทคู่แข่ง เพื่อเอาไปใช้เป็นฐานลูกค้าให้บริษัทใหม่',
                answer: 'insiderthreats',
                explanation: 'การที่พนักงานขโมยข้อมูลองค์กรเพื่อผลประโยชน์ส่วนตัวก่อนย้ายงาน เป็น Insider Threat ที่พบได้บ่อยและป้องกันยาก'
            },
            {
                id: 's12',
                text: 'กลุ่ม DDoS โจมตีเว็บไซต์ของบริษัทอาหารยักษ์ใหญ่ เพื่อประท้วงการทดลองกับสัตว์ พร้อมเผยแพร่วิดีโอหลักฐานความทารุณ',
                answer: 'hacktivists',
                explanation: 'การโจมตี DDoS พร้อมเผยแพร่หลักฐานเพื่อประท้วงประเด็นสิทธิสัตว์ เป็นปฏิบัติการแบบ Hacktivism ที่ชัดเจน'
            }
        ]
    }
];

// ==================== AUDIO ENGINE (Web Audio API) ====================
class AudioEngine {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    init() {
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            this.enabled = false;
        }
    }

    play(type) {
        if (!this.enabled || !this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);

            switch (type) {
                case 'correct':
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(523, this.ctx.currentTime);
                    osc.frequency.setValueAtTime(659, this.ctx.currentTime + 0.1);
                    osc.frequency.setValueAtTime(784, this.ctx.currentTime + 0.2);
                    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);
                    osc.start(this.ctx.currentTime);
                    osc.stop(this.ctx.currentTime + 0.4);
                    break;
                case 'wrong':
                    osc.type = 'sawtooth';
                    osc.frequency.setValueAtTime(200, this.ctx.currentTime);
                    osc.frequency.setValueAtTime(150, this.ctx.currentTime + 0.15);
                    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);
                    osc.start(this.ctx.currentTime);
                    osc.stop(this.ctx.currentTime + 0.3);
                    break;
                case 'select':
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
                    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);
                    osc.start(this.ctx.currentTime);
                    osc.stop(this.ctx.currentTime + 0.1);
                    break;
                case 'combo':
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
                    osc.frequency.setValueAtTime(800, this.ctx.currentTime + 0.08);
                    osc.frequency.setValueAtTime(1000, this.ctx.currentTime + 0.16);
                    osc.frequency.setValueAtTime(1200, this.ctx.currentTime + 0.24);
                    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
                    osc.start(this.ctx.currentTime);
                    osc.stop(this.ctx.currentTime + 0.35);
                    break;
                case 'complete':
                    const notes = [523, 659, 784, 1047];
                    notes.forEach((freq, i) => {
                        const o = this.ctx.createOscillator();
                        const g = this.ctx.createGain();
                        o.connect(g);
                        g.connect(this.ctx.destination);
                        o.type = 'sine';
                        o.frequency.setValueAtTime(freq, this.ctx.currentTime + i * 0.15);
                        g.gain.setValueAtTime(0.12, this.ctx.currentTime + i * 0.15);
                        g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.15 + 0.3);
                        o.start(this.ctx.currentTime + i * 0.15);
                        o.stop(this.ctx.currentTime + i * 0.15 + 0.3);
                    });
                    break;
            }
        } catch (e) {}
    }
}

// ==================== MATRIX RAIN ====================
class MatrixRain {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF';
        this.columns = [];
        this.fontSize = 14;
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        const colCount = Math.floor(this.canvas.width / this.fontSize);
        this.columns = Array(colCount).fill(0).map(() => Math.random() * this.canvas.height / this.fontSize);
    }

    draw() {
        this.ctx.fillStyle = 'rgba(6, 6, 15, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.fillStyle = '#00f0ff';
        this.ctx.font = `${this.fontSize}px monospace`;

        for (let i = 0; i < this.columns.length; i++) {
            const char = this.chars[Math.floor(Math.random() * this.chars.length)];
            const x = i * this.fontSize;
            const y = this.columns[i] * this.fontSize;

            this.ctx.globalAlpha = Math.random() * 0.5 + 0.1;
            this.ctx.fillText(char, x, y);
            this.ctx.globalAlpha = 1;

            if (y > this.canvas.height && Math.random() > 0.975) {
                this.columns[i] = 0;
            }
            this.columns[i]++;
        }
    }
}

// ==================== PARTICLE SYSTEM ====================
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    emit(x, y, color, count = 20) {
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x, y,
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8,
                size: Math.random() * 4 + 1,
                color: color,
                life: 1,
                decay: Math.random() * 0.02 + 0.01
            });
        }
    }

    update() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.particles = this.particles.filter(p => p.life > 0);
        for (const p of this.particles) {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // gravity
            p.life -= p.decay;
            this.ctx.globalAlpha = p.life;
            this.ctx.fillStyle = p.color;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        }
        this.ctx.globalAlpha = 1;
    }
}

// ==================== GAME ENGINE ====================
class MeetTheHackersGame {
    constructor() {
        // State
        this.currentScreen = 'welcome';
        this.currentRound = 0;
        this.score = 0;
        this.combo = 0;
        this.maxCombo = 0;
        this.totalCorrect = 0;
        this.totalWrong = 0;
        this.matchedInRound = 0;
        this.roundScenarios = [];
        this.roundAttackerTypes = [];
        this.selectedScenario = null;
        this.isProcessing = false;

        // DOM
        this.screens = {
            welcome: document.getElementById('welcome-screen'),
            tutorial: document.getElementById('tutorial-screen'),
            game: document.getElementById('game-screen'),
            result: document.getElementById('result-screen')
        };

        // Audio
        this.audio = new AudioEngine();

        // Canvas systems
        this.matrix = new MatrixRain(document.getElementById('matrix-canvas'));
        this.particles = new ParticleSystem(document.getElementById('particle-canvas'));

        // Init
        this.bindEvents();
        this.startAnimationLoop();
    }

    // ==================== EVENT BINDING ====================
    bindEvents() {
        document.getElementById('btn-start').addEventListener('click', () => {
            this.audio.init();
            this.showScreen('tutorial');
        });

        document.getElementById('btn-play').addEventListener('click', () => {
            this.startGame();
        });

        document.getElementById('btn-next-round').addEventListener('click', () => {
            this.nextRound();
        });

        document.getElementById('btn-retry').addEventListener('click', () => {
            this.resetGame();
        });

        // Exit game
        document.getElementById('btn-exit-game').addEventListener('click', () => {
            this.showExitModal();
        });

        document.getElementById('btn-confirm-exit').addEventListener('click', () => {
            this.confirmExit();
        });

        document.getElementById('btn-cancel-exit').addEventListener('click', () => {
            this.hideExitModal();
        });

        // Close exit modal on background click
        document.getElementById('exit-modal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                this.hideExitModal();
            }
        });

        // Escape key to open/close exit modal during game
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.currentScreen === 'game') {
                const modal = document.getElementById('exit-modal');
                if (modal.classList.contains('active')) {
                    this.hideExitModal();
                } else {
                    this.showExitModal();
                }
            }
        });
    }

    // ==================== EXIT SYSTEM ====================
    showExitModal() {
        document.getElementById('exit-current-score').textContent = this.score;
        document.getElementById('exit-current-round').textContent = `${this.currentRound + 1}/${ROUNDS.length}`;
        document.getElementById('exit-modal').classList.add('active');
    }

    hideExitModal() {
        document.getElementById('exit-modal').classList.remove('active');
    }

    confirmExit() {
        this.hideExitModal();
        this.showScreen('welcome');
    }

    // ==================== SCREEN MANAGEMENT ====================
    showScreen(name) {
        Object.values(this.screens).forEach(s => s.classList.remove('active'));
        this.screens[name].classList.add('active');
        this.currentScreen = name;
    }

    // ==================== GAME FLOW ====================
    startGame() {
        this.score = 0;
        this.combo = 0;
        this.maxCombo = 0;
        this.totalCorrect = 0;
        this.totalWrong = 0;
        this.currentRound = 0;
        this.showScreen('game');
        this.loadRound();
    }

    resetGame() {
        this.showScreen('welcome');
    }

    loadRound() {
        const round = ROUNDS[this.currentRound];
        this.matchedInRound = 0;
        this.selectedScenario = null;
        this.isProcessing = false;
        this.roundScenarios = [...round.scenarios];

        // Determine which attacker types are needed for this round
        const neededTypes = [...new Set(round.scenarios.map(s => s.answer))];
        this.roundAttackerTypes = neededTypes.map(id => ATTACKER_TYPES[id]);

        // Shuffle scenarios
        this.roundScenarios = this.shuffleArray(this.roundScenarios);
        // Shuffle attacker types
        this.roundAttackerTypes = this.shuffleArray(this.roundAttackerTypes);

        // Update HUD
        this.updateHUD();

        // Render
        this.renderScenarios();
        this.renderAttackerZones();

        // Hide transition
        document.getElementById('round-transition').classList.remove('active');
    }

    nextRound() {
        this.currentRound++;
        if (this.currentRound >= ROUNDS.length) {
            this.showResults();
        } else {
            this.loadRound();
        }
    }

    // ==================== RENDERING ====================
    renderScenarios() {
        const container = document.getElementById('scenario-cards');
        container.innerHTML = '';

        this.roundScenarios.forEach((s, index) => {
            const card = document.createElement('div');
            card.className = 'scenario-card';
            card.id = `scenario-${s.id}`;
            card.draggable = true;
            card.dataset.id = s.id;
            card.dataset.answer = s.answer;

            card.innerHTML = `
                <div class="scenario-number">SCENARIO #${index + 1}</div>
                <div class="scenario-text">${s.text}</div>
                <div class="scenario-hint">
                    <span>💡</span>
                    <span>คลิกเพื่อเลือก หรือลากไปวางที่ประเภทผู้โจมตี</span>
                </div>
            `;

            // Click to select
            card.addEventListener('click', (e) => {
                if (card.classList.contains('matched') || this.isProcessing) return;
                this.selectScenario(s.id, card);
            });

            // Drag events
            card.addEventListener('dragstart', (e) => {
                if (card.classList.contains('matched')) {
                    e.preventDefault();
                    return;
                }
                card.classList.add('dragging');
                e.dataTransfer.setData('text/plain', s.id);
                e.dataTransfer.effectAllowed = 'move';
                this.selectScenario(s.id, card);
            });

            card.addEventListener('dragend', () => {
                card.classList.remove('dragging');
            });

            // Stagger animation
            card.style.opacity = '0';
            card.style.transform = 'translateX(-30px)';
            setTimeout(() => {
                card.style.transition = 'all 0.4s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateX(0)';
            }, index * 100 + 100);

            container.appendChild(card);
        });
    }

    renderAttackerZones() {
        const container = document.getElementById('attacker-zones');
        container.innerHTML = '';

        this.roundAttackerTypes.forEach((type, index) => {
            const zone = document.createElement('div');
            zone.className = 'attacker-zone';
            zone.id = `zone-${type.id}`;
            zone.dataset.type = type.id;

            zone.innerHTML = `
                <div class="zone-icon">${type.icon}</div>
                <div class="zone-info">
                    <div class="zone-name">${type.name}</div>
                    <div class="zone-desc">${type.nameTh}</div>
                </div>
                <div class="zone-count" id="count-${type.id}">0</div>
            `;

            // Click to match
            zone.addEventListener('click', () => {
                if (zone.classList.contains('matched') || this.isProcessing) return;
                if (this.selectedScenario) {
                    this.attemptMatch(this.selectedScenario, type.id);
                }
            });

            // Drag events
            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                zone.classList.add('drag-over');
            });

            zone.addEventListener('dragleave', () => {
                zone.classList.remove('drag-over');
            });

            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.classList.remove('drag-over');
                const scenarioId = e.dataTransfer.getData('text/plain');
                if (scenarioId) {
                    this.attemptMatch(scenarioId, type.id);
                }
            });

            // Stagger animation
            zone.style.opacity = '0';
            zone.style.transform = 'translateX(30px)';
            setTimeout(() => {
                zone.style.transition = 'all 0.4s ease';
                zone.style.opacity = '1';
                zone.style.transform = 'translateX(0)';
            }, index * 100 + 200);

            container.appendChild(zone);
        });
    }

    // ==================== SELECTION ====================
    selectScenario(id, cardElement) {
        if (this.isProcessing) return;

        // Deselect previous
        document.querySelectorAll('.scenario-card.selected').forEach(c => c.classList.remove('selected'));

        // Select new
        if (this.selectedScenario === id) {
            this.selectedScenario = null;
            // Remove highlight from zones
            document.querySelectorAll('.attacker-zone').forEach(z => z.classList.remove('highlight'));
        } else {
            this.selectedScenario = id;
            cardElement.classList.add('selected');
            this.audio.play('select');
            // Highlight available zones
            document.querySelectorAll('.attacker-zone:not(.matched)').forEach(z => z.classList.add('highlight'));
        }
    }

    // ==================== MATCHING ====================
    attemptMatch(scenarioId, attackerTypeId) {
        if (this.isProcessing) return;
        this.isProcessing = true;

        const scenario = this.findScenario(scenarioId);
        if (!scenario) {
            this.isProcessing = false;
            return;
        }

        const isCorrect = scenario.answer === attackerTypeId;
        const card = document.getElementById(`scenario-${scenarioId}`);
        const zone = document.getElementById(`zone-${attackerTypeId}`);

        // Remove highlights
        document.querySelectorAll('.attacker-zone').forEach(z => z.classList.remove('highlight'));

        if (isCorrect) {
            this.handleCorrect(scenario, card, zone);
        } else {
            this.handleWrong(scenario, card, zone, attackerTypeId);
        }
    }

    handleCorrect(scenario, card, zone) {
        this.combo++;
        if (this.combo > this.maxCombo) this.maxCombo = this.combo;
        this.totalCorrect++;

        // Score calculation
        let points = 100;
        if (this.combo >= 2) {
            points += this.combo * 25; // Combo bonus
        }
        this.score += points;
        this.matchedInRound++;

        // Audio
        if (this.combo >= 3) {
            this.audio.play('combo');
        } else {
            this.audio.play('correct');
        }

        // Visual effects
        card.classList.add('matched');
        card.classList.remove('selected');
        zone.classList.add('matched', 'correct');

        // Particle burst from zone
        const zoneRect = zone.getBoundingClientRect();
        this.particles.emit(
            zoneRect.left + zoneRect.width / 2,
            zoneRect.top + zoneRect.height / 2,
            ATTACKER_TYPES[scenario.answer].color,
            30
        );

        // Score popup
        this.showScorePopup(zoneRect, `+${points}`, true);

        // Update combo indicator
        this.updateCombo();

        // Show feedback
        this.showFeedback(true, '✅ ถูกต้อง!', scenario.explanation, () => {
            this.selectedScenario = null;
            this.isProcessing = false;
            this.updateHUD();

            // Check if round complete
            if (this.matchedInRound >= this.roundScenarios.length) {
                this.completeRound();
            }
        });
    }

    handleWrong(scenario, card, zone, wrongTypeId) {
        this.combo = 0;
        this.totalWrong++;

        // Audio
        this.audio.play('wrong');

        // Visual effects
        card.classList.add('wrong');
        setTimeout(() => card.classList.remove('wrong'), 600);

        // Score popup
        const cardRect = card.getBoundingClientRect();
        this.showScorePopup(cardRect, '-0', false);

        // Update combo
        this.updateCombo();

        const correctType = ATTACKER_TYPES[scenario.answer];
        const wrongType = ATTACKER_TYPES[wrongTypeId];

        this.showFeedback(
            false,
            '❌ ไม่ถูกต้อง',
            `สถานการณ์นี้ไม่ใช่ ${wrongType.name} (${wrongType.nameTh})\n\n💡 คำใบ้: ${scenario.explanation}`,
            () => {
                card.classList.remove('selected');
                this.selectedScenario = null;
                this.isProcessing = false;
            }
        );
    }

    // ==================== FEEDBACK ====================
    showFeedback(isCorrect, title, explanation, callback) {
        const overlay = document.getElementById('feedback-overlay');
        const icon = document.getElementById('feedback-icon');
        const message = document.getElementById('feedback-message');
        const explanationEl = document.getElementById('feedback-explanation');

        overlay.className = `feedback-overlay active ${isCorrect ? 'correct' : 'incorrect'}`;
        icon.textContent = isCorrect ? '🎉' : '💥';
        message.textContent = title;
        explanationEl.textContent = explanation;

        // Auto dismiss
        setTimeout(() => {
            overlay.className = 'feedback-overlay';
            if (callback) callback();
        }, isCorrect ? 1800 : 2500);
    }

    showScorePopup(rect, text, isPositive) {
        const popup = document.getElementById('score-popup');
        popup.style.left = `${rect.left + rect.width / 2}px`;
        popup.style.top = `${rect.top}px`;
        popup.textContent = text;
        popup.className = `score-popup show ${isPositive ? 'positive' : 'negative'}`;

        setTimeout(() => {
            popup.className = 'score-popup';
        }, 1000);
    }

    // ==================== HUD ====================
    updateHUD() {
        document.getElementById('round-display').textContent = `${this.currentRound + 1} / ${ROUNDS.length}`;
        document.getElementById('score-display').textContent = this.score;

        const totalScenarios = ROUNDS.reduce((sum, r) => sum + r.scenarios.length, 0);
        const completedScenarios = ROUNDS.slice(0, this.currentRound).reduce((sum, r) => sum + r.scenarios.length, 0) + this.matchedInRound;
        const progress = (completedScenarios / totalScenarios) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
    }

    updateCombo() {
        const indicator = document.getElementById('combo-indicator');
        const text = document.getElementById('combo-text');

        if (this.combo >= 2) {
            indicator.classList.add('active');
            text.textContent = `🔥 COMBO x${this.combo}`;
        } else {
            indicator.classList.remove('active');
        }
    }

    // ==================== ROUND COMPLETION ====================
    completeRound() {
        this.audio.play('complete');

        const transition = document.getElementById('round-transition');
        const completeText = document.getElementById('round-complete-text');
        const roundScore = document.getElementById('round-score');
        const nextBtn = document.getElementById('btn-next-round');

        completeText.textContent = `${ROUNDS[this.currentRound].name} สำเร็จ!`;
        roundScore.textContent = `คะแนนสะสม: ${this.score}`;

        if (this.currentRound >= ROUNDS.length - 1) {
            nextBtn.querySelector('.btn-text').textContent = 'ดูผลลัพธ์';
        } else {
            nextBtn.querySelector('.btn-text').textContent = 'ด่านถัดไป';
        }

        transition.classList.add('active');
    }

    // ==================== RESULTS ====================
    showResults() {
        this.showScreen('result');

        const maxScore = ROUNDS.reduce((sum, r) => sum + r.scenarios.length * 100, 0) + 300; // Base + possible combo bonus
        const percentage = Math.min(100, Math.round((this.score / (ROUNDS.reduce((sum, r) => sum + r.scenarios.length, 0) * 100)) * 100));

        // Rank
        let rank, title;
        if (percentage >= 100) {
            rank = '🏆';
            title = 'ผู้เชี่ยวชาญด้านไซเบอร์!';
        } else if (percentage >= 80) {
            rank = '🥇';
            title = 'นักวิเคราะห์ไซเบอร์ระดับสูง!';
        } else if (percentage >= 60) {
            rank = '🥈';
            title = 'นักวิเคราะห์ไซเบอร์ระดับกลาง';
        } else if (percentage >= 40) {
            rank = '🥉';
            title = 'นักวิเคราะห์ไซเบอร์มือใหม่';
        } else {
            rank = '📚';
            title = 'ยังต้องฝึกฝนเพิ่มเติม';
        }

        document.getElementById('result-rank').textContent = rank;
        document.getElementById('result-title').textContent = title;

        // Animate score
        this.animateNumber('final-score', this.score, 1500);

        const totalScenarios = ROUNDS.reduce((sum, r) => sum + r.scenarios.length, 0);
        document.getElementById('max-score').textContent = `/ ${totalScenarios * 100}+`;

        document.getElementById('stat-correct').textContent = this.totalCorrect;
        document.getElementById('stat-wrong').textContent = this.totalWrong;
        document.getElementById('stat-combo').textContent = this.maxCombo;

        // Knowledge Summary
        this.renderKnowledgeSummary();

        this.audio.play('complete');
    }

    renderKnowledgeSummary() {
        const container = document.getElementById('knowledge-cards');
        container.innerHTML = '';

        Object.values(ATTACKER_TYPES).forEach(type => {
            const card = document.createElement('div');
            card.className = 'knowledge-card';
            card.innerHTML = `
                <div class="knowledge-card-header">
                    <span class="knowledge-card-icon">${type.icon}</span>
                    <span class="knowledge-card-title">${type.name} (${type.nameTh})</span>
                </div>
                <div class="knowledge-card-body">${type.description}</div>
            `;
            container.appendChild(card);
        });
    }

    animateNumber(elementId, target, duration) {
        const el = document.getElementById(elementId);
        const start = 0;
        const startTime = performance.now();

        const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            el.textContent = Math.round(start + (target - start) * eased);
            if (progress < 1) requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);
    }

    // ==================== UTILITIES ====================
    findScenario(id) {
        for (const round of ROUNDS) {
            const found = round.scenarios.find(s => s.id === id);
            if (found) return found;
        }
        return null;
    }

    shuffleArray(arr) {
        const shuffled = [...arr];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    // ==================== ANIMATION LOOP ====================
    startAnimationLoop() {
        const loop = () => {
            this.matrix.draw();
            this.particles.update();
            requestAnimationFrame(loop);
        };
        loop();
    }
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', () => {
    window.game = new MeetTheHackersGame();
});
