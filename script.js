// script.js - Aprende Contabilidad Jugando

const companies = {
    gansito: { name: 'Gansito 🍬', category: 'food' },
    takis: { name: 'Takis 🌶️', category: 'food' },
    cheetos: { name: 'Cheetos 🧀', category: 'food' },
    cocacola: { name: 'Coca-Cola 🥤', category: 'drink' },
    sprite: { name: 'Sprite 🥤', category: 'drink' },
    apple: { name: 'Apple 📱', category: 'tech' },
    hp: { name: 'HP 💻', category: 'tech' },
    audi: { name: 'Audi 🚗', category: 'car' },
    chevrolet: { name: 'Chevrolet 🚙', category: 'car' },
    pepsi: { name: 'Pepsi 🥤', category: 'drink' },
    nike: { name: 'Nike 👟', category: 'fashion' },
    samsung: { name: 'Samsung 📺', category: 'tech' },
    netflix: { name: 'Netflix 🎬', category: 'media' },
    bimbo: { name: 'Bimbo 🥐', category: 'food' }
};

const scenarios = {
    basico: [
        { text: 'Se vendieron inventarios por $6,000 al contado.', correct: { debit: ['Caja 💰'], credit: ['Ventas 💵'] }, amount: 6000 },
        { text: 'Compraron materia prima por $4,500 al contado.', correct: { debit: ['Inventario 📦'], credit: ['Caja 💰'] }, amount: 4500 },
        { text: 'Pagaron nómina por $3,200.', correct: { debit: ['Gastos de Nómina 👥'], credit: ['Caja 💰'] }, amount: 3200 },
        { text: 'Recibieron cobro de clientes por $5,000.', correct: { debit: ['Caja 💰'], credit: ['Clientes 👥'] }, amount: 5000 },
        { text: 'Se devolvió mercancía a proveedores por $2,000.', correct: { debit: ['Proveedores 🏪'], credit: ['Inventario 📦'] }, amount: 2000 },
        { text: 'Se registra una inversión inicial de $20,000 en capital.', correct: { debit: ['Caja 💰'], credit: ['Capital 💼'] }, amount: 20000 },
        { text: 'Se paga un anticipo a proveedores por $3,500.', correct: { debit: ['Proveedores 🏪'], credit: ['Caja 💰'] }, amount: 3500 },
        { text: 'Se recibe un préstamo bancario por $10,000.', correct: { debit: ['Caja 💰'], credit: ['Préstamos Bancarios 🏦'] }, amount: 10000 },
        { text: 'Se paga intereses por $500.', correct: { debit: ['Gastos de Intereses 💸'], credit: ['Caja 💰'] }, amount: 500 },
        { text: 'Se registra una venta con descuento por $3,000.', correct: { debit: ['Caja 💰'], credit: ['Ventas 💵'] }, amount: 3000 }
    ],
    intermedio: [
        { text: 'Se vendió a crédito por $12,000.', correct: { debit: ['Clientes 👥'], credit: ['Ventas 💵'] }, amount: 12000 },
        { text: 'Se recibió pago de clientes por $8,000.', correct: { debit: ['Caja 💰'], credit: ['Clientes 👥'] }, amount: 8000 },
        { text: 'Se compró equipo por $18,000 al contado.', correct: { debit: ['Equipo 🛠️'], credit: ['Caja 💰'] }, amount: 18000 },
        { text: 'Se registró gasto de electricidad por $1,200.', correct: { debit: ['Gastos de Nómina 👥'], credit: ['Caja 💰'] }, amount: 1200 },
        { text: 'Se pagó deuda a proveedores por $7,000.', correct: { debit: ['Proveedores 🏪'], credit: ['Caja 💰'] }, amount: 7000 },
        { text: 'Se otorga crédito a un cliente por $4,000.', correct: { debit: ['Clientes 👥'], credit: ['Ventas 💵'] }, amount: 4000 },
        { text: 'Se compra inventario a crédito por $6,500.', correct: { debit: ['Inventario 📦'], credit: ['Proveedores 🏪'] }, amount: 6500 },
        { text: 'Se registra una provisión para cuentas incobrables por $800.', correct: { debit: ['Gastos de Cuentas Incobrables 📉'], credit: ['Provisión para Cuentas Incobrables 📊'] }, amount: 800 },
        { text: 'Se paga alquiler por $2,500.', correct: { debit: ['Gastos de Alquiler 🏢'], credit: ['Caja 💰'] }, amount: 2500 },
        { text: 'Se recibe mercancía devuelta de clientes por $1,200.', correct: { debit: ['Devoluciones sobre Ventas 📦'], credit: ['Clientes 👥'] }, amount: 1200 }
    ],
    experto: [
        { text: 'Se deprecia el equipo por $2,200.', correct: { debit: ['Gastos de Depreciación 📉'], credit: ['Depreciación Acumulada 📊'] }, amount: 2200 },
        { text: 'Se pagan impuestos por $5,500.', correct: { debit: ['Impuestos por Pagar 📋'], credit: ['Caja 💰'] }, amount: 5500 },
        { text: 'Se declaran dividendos por $9,000.', correct: { debit: ['Dividendos 🎁'], credit: ['Caja 💰'] }, amount: 9000 },
        { text: 'Se amortiza un activo intangible por $3,000.', correct: { debit: ['Gastos de Depreciación 📉'], credit: ['Equipo 🛠️'] }, amount: 3000 },
        { text: 'Se registra un ajuste por depreciación acumulada de $1,500.', correct: { debit: ['Gastos de Depreciación 📉'], credit: ['Depreciación Acumulada 📊'] }, amount: 1500 },
        { text: 'Se paga servicio de consultoría por $4,600.', correct: { debit: ['Gastos de Nómina 👥'], credit: ['Caja 💰'] }, amount: 4600 },
        { text: 'Se reconoce ingreso devengado por $7,500.', correct: { debit: ['Clientes 👥'], credit: ['Ventas 💵'] }, amount: 7500 },
        { text: 'Se registra una revaluación de activos por $5,000.', correct: { debit: ['Revaluación de Activos 📈'], credit: ['Ajustes por Revaluación 📊'] }, amount: 5000 },
        { text: 'Se paga bono a empleados por $4,000.', correct: { debit: ['Gastos de Nómina 👥'], credit: ['Caja 💰'] }, amount: 4000 },
        { text: 'Se registra ingreso por intereses ganados por $600.', correct: { debit: ['Caja 💰'], credit: ['Ingresos por Intereses 💰'] }, amount: 600 }
    ]
};

const questions = {
    basico: [
        { text: '¿Qué cuenta aumenta en el Debe?', options: ['Caja', 'Ventas', 'Capital', 'Impuestos por Pagar'], correct: 0 },
        { text: '¿Cuál es un activo?', options: ['Proveedores', 'Inventario', 'Ventas', 'Dividendos'], correct: 1 },
        { text: '¿Qué representa el Haber en una venta al contado?', options: ['Caja', 'Inventario', 'Ventas', 'Sueldos'], correct: 2 },
        { text: '¿Dónde se registra el pago de nómina?', options: ['Debe', 'Haber', 'Activo', 'Patrimonio'], correct: 0 },
        { text: '¿Qué aumenta cuando compras mercancía al contado?', options: ['Caja', 'Inventario', 'Ventas', 'Clientes'], correct: 1 },
        { text: '¿Cuál es el efecto de pagar una deuda a proveedores?', options: ['Aumenta Caja', 'Disminuye Caja', 'Aumenta Ventas', 'Disminuye Inventario'], correct: 1 },
        { text: '¿Qué cuenta es pasivo?', options: ['Caja', 'Clientes', 'Proveedores', 'Capital'], correct: 2 }
    ],
    intermedio: [
        { text: '¿Qué cuenta se debita en una venta a crédito?', options: ['Caja', 'Clientes', 'Ventas', 'Inventario'], correct: 1 },
        { text: '¿Qué representa el balance general?', options: ['Resultados', 'Situación financiera', 'Flujo de efectivo', 'Ingresos'], correct: 1 },
        { text: '¿Dónde se registra la depreciación?', options: ['Debe', 'Haber', 'Activo', 'Pasivo'], correct: 0 },
        { text: '¿Qué cuenta aumenta con una venta?', options: ['Inventario', 'Caja', 'Ventas', 'Proveedores'], correct: 2 },
        { text: '¿Cuál es una cuenta de patrimonio?', options: ['Caja', 'Proveedores', 'Capital', 'Ventas'], correct: 2 },
        { text: '¿Qué ocurre si se paga deuda a proveedores?', options: ['Aumenta Proveedores', 'Disminuye Caja', 'Aumenta Ventas', 'Aumenta Inventario'], correct: 1 },
        { text: '¿Cómo se clasifica la caja?', options: ['Activo', 'Pasivo', 'Gasto', 'Ingreso'], correct: 0 }
    ],
    experto: [
        { text: '¿Qué es la depreciación acumulada?', options: ['Activo', 'Gasto', 'Cuenta contraactivo', 'Ingreso'], correct: 2 },
        { text: '¿Cuál es una cuenta de gasto?', options: ['Ventas', 'Caja', 'Gastos de Nómina', 'Capital'], correct: 2 },
        { text: '¿Qué aumenta en un asiento de impuestos pagados?', options: ['Caja', 'Impuestos por Pagar', 'Gastos', 'Clientes'], correct: 2 },
        { text: '¿Dónde se registra una venta a crédito?', options: ['Debe Inventario', 'Haber Ventas', 'Debe Caja', 'Haber Caja'], correct: 1 },
        { text: '¿Qué tipo de cuenta es Depreciación Acumulada?', options: ['Activo', 'Pasivo', 'Cuenta contraactivo', 'Gasto'], correct: 2 },
        { text: '¿Qué indica un asiento doble correcto?', options: ['Solo Debe', 'Solo Haber', 'Debe igual a Haber', 'Ninguno'], correct: 2 },
        { text: '¿Qué cuenta crece con ingreso por ventas?', options: ['Caja', 'Ventas', 'Inventario', 'Proveedores'], correct: 1 }
    ]
};

const accounts = [
    'Caja 💰', 'Clientes 👥', 'Inventario 📦', 'Equipo 🛠️', 'Ventas 💵',
    'Gastos de Nómina 👥', 'Gastos de Depreciación 📉', 'Depreciación Acumulada 📊',
    'Impuestos por Pagar 📋', 'Dividendos 🎁', 'Proveedores 🏪', 'Capital 💼',
    'Préstamos Bancarios 🏦', 'Gastos de Intereses 💸', 'Gastos de Cuentas Incobrables 📉',
    'Provisión para Cuentas Incobrables 📊', 'Gastos de Alquiler 🏢', 'Devoluciones sobre Ventas 📦',
    'Revaluación de Activos 📈', 'Ajustes por Revaluación 📊', 'Ingresos por Intereses 💰'
];

// State variables
let currentLevel = '';
let currentCompany = '';
let currentSection = '';
let currentScenarioIndex = 0;
let currentQuestionIndex = 0;
let ledger = {};
let achievements = [];
let draggedItem = null;
let calcExpression = '';
let entryNumber = 1;

// DOM references
let welcome, difficulty, companiesDiv, sectionChoice, scenario, feedback, balanceDiv, achievementsDiv, calculator, toggleCalc, exitSessionBtn;

function initLedger() {
    ledger = {};
    accounts.forEach(acc => {
        ledger[acc] = [];
    });
}

function initializeDOM() {
    welcome = document.getElementById('welcome');
    difficulty = document.getElementById('difficulty');
    companiesDiv = document.getElementById('companies');
    sectionChoice = document.getElementById('section-choice');
    scenario = document.getElementById('scenario');
    feedback = document.getElementById('feedback');
    balanceDiv = document.getElementById('balance');
    achievementsDiv = document.getElementById('achievements');
    calculator = document.getElementById('calculator');
    toggleCalc = document.getElementById('toggle-calc');
    exitSessionBtn = document.getElementById('exit-session');

    // Hide all except welcome
    welcome.classList.remove('hidden');
    difficulty.classList.add('hidden');
    companiesDiv.classList.add('hidden');
    sectionChoice.classList.add('hidden');
    scenario.classList.add('hidden');
    feedback.classList.add('hidden');
    balanceDiv.classList.add('hidden');
    achievementsDiv.classList.add('hidden');
    calculator.classList.add('hidden');
    toggleCalc.classList.add('hidden');

    setupEventListeners();
    initLedger();
}

function setupEventListeners() {
    document.getElementById('start-btn').addEventListener('click', () => {
        console.log('Start button clicked');
        welcome.classList.add('hidden');
        difficulty.classList.remove('hidden');
        toggleCalc.classList.remove('hidden');
    });

    document.getElementById('toggle-calc').addEventListener('click', () => {
        calculator.classList.toggle('hidden');
    });

    document.getElementById('close-calc').addEventListener('click', () => {
        calculator.classList.add('hidden');
    });

    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const level = e.target.closest('.difficulty-btn').dataset.level;
            console.log('Difficulty selected:', level);
            currentLevel = level;
            difficulty.classList.add('hidden');
            companiesDiv.classList.remove('hidden');
        });
    });

    document.querySelectorAll('.company-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const company = e.target.closest('.company-btn').dataset.company;
            console.log('Company selected:', company);
            currentCompany = company;
            companiesDiv.classList.add('hidden');
            sectionChoice.classList.remove('hidden');
            document.getElementById('section-choice-title').textContent = `Selecciona el modo para ${companies[currentCompany].name}`;
            initLedger();
            updateLedgerDisplay();
        });
    });

    document.getElementById('back-to-start').addEventListener('click', () => {
        companiesDiv.classList.add('hidden');
        welcome.classList.remove('hidden');
    });

    document.querySelectorAll('.section-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const section = e.target.closest('.section-card').dataset.section;
            console.log('Section selected:', section);
            currentSection = section;
            sectionChoice.classList.add('hidden');
            scenario.classList.remove('hidden');
            balanceDiv.classList.remove('hidden');
            currentScenarioIndex = 0;
            currentQuestionIndex = 0;
            loadScenario();
        });
    });

    document.getElementById('submit-entry').addEventListener('click', () => {
        if (currentSection === 'diario') {
            checkEntry();
        }
    });

    document.getElementById('submit-entry-question').addEventListener('click', () => {
        if (currentSection === 'preguntas') {
            checkQuestion();
        }
    });

    document.getElementById('next-scenario').addEventListener('click', nextScenario);

    document.getElementById('exit-session').addEventListener('click', () => {
        exitSession();
    });

    document.getElementById('back-to-companies').addEventListener('click', () => {
        sectionChoice.classList.add('hidden');
        companiesDiv.classList.remove('hidden');
    });

    setupDragDrop();
    setupCalculator();
}

function setupDragDrop() {
    document.addEventListener('dragstart', (e) => {
        if (e.target.classList.contains('account-item')) {
            draggedItem = e.target;
            e.dataTransfer.effectAllowed = 'move';
        }
    });

    document.addEventListener('dragover', (e) => {
        if (e.target.classList.contains('drop-zone')) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
        }
    });

    document.addEventListener('drop', (e) => {
        if (e.target.classList.contains('drop-zone') && draggedItem) {
            e.preventDefault();
            const clone = draggedItem.cloneNode(true);
            clone.classList.add('dragged-item');
            clone.draggable = false;
            e.target.appendChild(clone);
            draggedItem.remove();
        }
    });
}

function setupCalculator() {
    const calcDisplay = document.getElementById('calc-display');
    document.querySelectorAll('.calc-buttons button').forEach(btn => {
        btn.addEventListener('click', () => {
            const value = btn.textContent;
            if (value === 'C') {
                calcExpression = '';
                calcDisplay.value = '';
            } else if (value === '=') {
                try {
                    calcDisplay.value = eval(calcExpression);
                    calcExpression = calcDisplay.value;
                } catch {
                    calcDisplay.value = 'Error';
                    calcExpression = '';
                }
            } else {
                calcExpression += value;
                calcDisplay.value = calcExpression;
            }
        });
    });
}

function loadScenario() {
    document.getElementById('current-company').textContent = companies[currentCompany].name;
    if (currentSection === 'diario') {
        const currentScenario = scenarios[currentLevel][currentScenarioIndex];
        document.getElementById('scenario-text').textContent = `Diario ${currentScenarioIndex + 1}/7: ${currentScenario.text}`;
        document.getElementById('journal-panel').classList.remove('hidden');
        document.getElementById('question-panel').classList.add('hidden');
        document.getElementById('debit-drop').innerHTML = '';
        document.getElementById('credit-drop').innerHTML = '';
        loadAccounts();
        balanceDiv.classList.remove('hidden');
        achievementsDiv.classList.add('hidden');
    } else if (currentSection === 'preguntas') {
        const currentQuestion = questions[currentLevel][currentQuestionIndex];
        document.getElementById('scenario-text').textContent = `Pregunta ${currentQuestionIndex + 1}/7`;
        document.getElementById('journal-panel').classList.add('hidden');
        document.getElementById('question-panel').classList.remove('hidden');
        loadQuestion();
        balanceDiv.classList.add('hidden');
        achievementsDiv.classList.add('hidden');
    }
    feedback.classList.add('hidden');
    if (currentSection === 'diario') {
        updateLedgerDisplay();
    }
}

function loadAccounts() {
    const accountsContainer = document.getElementById('accounts-container');
    accountsContainer.innerHTML = '';
    accounts.forEach(account => {
        const item = document.createElement('div');
        item.className = 'account-item';
        item.textContent = account;
        item.draggable = true;
        accountsContainer.appendChild(item);
    });
}

function checkEntry() {
    const currentScenario = scenarios[currentLevel][currentScenarioIndex];
    const debitItems = Array.from(document.getElementById('debit-drop').children).map(item => item.textContent);
    const creditItems = Array.from(document.getElementById('credit-drop').children).map(item => item.textContent);
    const correctDebit = currentScenario.correct.debit;
    const correctCredit = currentScenario.correct.credit;
    const isCorrect = arraysEqual(debitItems, correctDebit) && arraysEqual(creditItems, correctCredit);

    updateLedger(currentScenario);
    updateLedgerDisplay();

    if (isCorrect) {
        document.getElementById('feedback-title').textContent = '¡Correcto! 🎉';
        document.getElementById('feedback-text').textContent = `Excelente registro para ${companies[currentCompany].name}.`;
        feedback.classList.add('correct');
        checkAchievements();
    } else {
        document.getElementById('feedback-title').textContent = 'Incorrecto ❌';
        document.getElementById('feedback-text').textContent = `La respuesta correcta era Debe: ${correctDebit.join(', ')} | Haber: ${correctCredit.join(', ')}.`;
        feedback.classList.add('incorrect');
    }
    showFeedbackButtons();
}

function loadQuestion() {
    const question = getQuestionByCompany(currentLevel, currentQuestionIndex);
    document.getElementById('question-text').textContent = question.text;
    const optionsContainer = document.getElementById('question-options');
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.dataset.index = index;
        btn.addEventListener('click', () => selectQuestionOption(index));
        optionsContainer.appendChild(btn);
    });
}

function getQuestionByCompany(level, index) {
    const questionSets = {
        gansito: questions[level],
        takis: questions[level],
        cheetos: questions[level],
        cocacola: questions[level],
        sprite: questions[level],
        apple: questions[level],
        hp: questions[level],
        audi: questions[level],
        chevrolet: questions[level],
        pepsi: questions[level],
        nike: questions[level],
        samsung: questions[level],
        netflix: questions[level],
        bimbo: questions[level]
    };
    
    let questionList = questionSets[currentCompany] || questions[level];
    
    // Crear variación de preguntas por empresa
    let variationIndex = Object.keys(companies).indexOf(currentCompany);
    let shuffledIndex = (index + variationIndex) % questionList.length;
    
    return questionList[shuffledIndex];
}

function selectQuestionOption(index) {
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    buttons[index].classList.add('selected');
}

function checkQuestion() {
    const question = getQuestionByCompany(currentLevel, currentQuestionIndex);
    const selectedBtn = document.querySelector('.option-btn.selected');
    const selectedIndex = selectedBtn ? parseInt(selectedBtn.dataset.index) : -1;
    const isCorrect = selectedIndex === question.correct;

    if (isCorrect) {
        document.getElementById('feedback-title').textContent = '¡Correcto! 🎉';
        document.getElementById('feedback-text').textContent = `¡Excelente! Has respondido correctamente.`;
        feedback.classList.add('correct');
        checkAchievements();
    } else {
        document.getElementById('feedback-title').textContent = 'Incorrecto ❌';
        document.getElementById('feedback-text').textContent = `La respuesta correcta era: ${question.options[question.correct]}`;
        feedback.classList.add('incorrect');
    }
    showFeedbackButtons();
}

function nextScenario() {
    feedback.classList.remove('correct', 'incorrect');
    if (currentSection === 'diario') {
        if (currentScenarioIndex < scenarios[currentLevel].length - 1) {
            currentScenarioIndex++;
            loadScenario();
        } else {
            exitSession();
        }
    } else if (currentSection === 'preguntas') {
        if (currentQuestionIndex < questions[currentLevel].length - 1) {
            currentQuestionIndex++;
            loadScenario();
        } else {
            exitSession();
        }
    }
}

function exitSession() {
    scenario.classList.add('hidden');
    balanceDiv.classList.add('hidden');
    feedback.classList.add('hidden');
    sectionChoice.classList.remove('hidden');
    currentScenarioIndex = 0;
    currentQuestionIndex = 0;
}

function updateLedger(scenario) {
    scenario.correct.debit.forEach(account => {
        if (ledger[account]) {
            ledger[account].push({ amount: scenario.amount, type: 'debit', entryNum: entryNumber++ });
        }
    });
    scenario.correct.credit.forEach(account => {
        if (ledger[account]) {
            ledger[account].push({ amount: scenario.amount, type: 'credit', entryNum: entryNumber++ });
        }
    });
}

function updateLedgerDisplay() {
    const ledgerHtml = document.getElementById('ledger-accounts');
    ledgerHtml.innerHTML = '';
    
    accounts.forEach(account => {
        if (ledger[account] && ledger[account].length > 0) {
            const accountDiv = document.createElement('div');
            accountDiv.className = 'ledger-account';
            
            let debitSum = 0, creditSum = 0;
            let html = `<h4>${account}</h4>`;
            html += '<table><thead><tr><th>Debe</th><th>Haber</th></tr></thead><tbody>';
            
            ledger[account].forEach(entry => {
                html += '<tr>';
                if (entry.type === 'debit') {
                    debitSum += entry.amount;
                    html += `<td>$${entry.amount}</td><td></td>`;
                } else {
                    creditSum += entry.amount;
                    html += `<td></td><td>$${entry.amount}</td>`;
                }
                html += '</tr>';
            });
            
            html += `<tr><td><strong>$${debitSum}</strong></td><td><strong>$${creditSum}</strong></td></tr>`;
            html += '</tbody></table>';
            accountDiv.innerHTML = html;
            ledgerHtml.appendChild(accountDiv);
        }
    });
}

function showFeedbackButtons() {
    console.log('Showing feedback buttons');
    feedback.classList.remove('hidden');
    
    const isLastScenario = currentScenarioIndex === scenarios[currentLevel].length - 1;
    const isLastQuestion = currentQuestionIndex === questions[currentLevel].length - 1;
    
    const nextBtn = document.getElementById('next-scenario');
    const exitBtn = document.getElementById('exit-session');
    
    if (isLastScenario || isLastQuestion) {
        if (nextBtn) nextBtn.classList.add('hidden');
        if (exitBtn) exitBtn.classList.remove('hidden');
    } else {
        if (nextBtn) nextBtn.classList.remove('hidden');
        if (exitBtn) exitBtn.classList.add('hidden');
    }
}

function checkAchievements() {
    if (!achievements.includes('first_correct')) {
        achievements.push('first_correct');
        showAchievement('¡Primer acierto! 🌟');
    }
}

function showAchievement(message) {
    const badge = document.createElement('div');
    badge.className = 'badge';
    badge.textContent = message;
    document.getElementById('badges-container').appendChild(badge);
    achievementsDiv.classList.remove('hidden');
}

function arraysEqual(a, b) {
    return a.length === b.length && a.every((val, index) => val === b[index]);
}

function isDebitAccount(account) {
    const debitAccounts = ["Caja 💰", "Clientes 👥", "Inventario 📦", "Equipo 🛠️", "Gastos de Nómina 👥", "Gastos de Depreciación 📉"];
    return debitAccounts.includes(account);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app');
    initializeDOM();
});
