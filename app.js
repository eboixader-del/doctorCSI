// app.js
// Lògica principal del joc "Aventura Mèdica"

// Estat global de l'aplicació
let state = {
    globalScore: 0,
    currentSystemId: null,
    currentQuizIndex: 0,
    completedSystems: [],
    alias: "Doctor/a Anònim"
};

// ----- NAVEGACIÓ I CANVI DE PANTALLES -----
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
        screen.classList.remove('active');
    });
    
    const activeScreen = document.getElementById(screenId);
    if(activeScreen) {
        activeScreen.classList.remove('hidden');
        // trigger reflow per a l'animació CSS
        void activeScreen.offsetWidth; 
        activeScreen.classList.add('active');
    }
    
    // Re-renderitzar icones automàticament
    if(typeof lucide !== 'undefined') lucide.createIcons();
}

function startGame() {
    const inputAlias = document.getElementById('doctor-alias').value.trim();
    if(inputAlias !== "") {
        state.alias = inputAlias;
    } else {
        state.alias = "Doctor/a Anònim";
    }
    renderSystemsGrid();
    showScreen('screen-systems');
}

function goBackToSystems() {
    showScreen('screen-systems');
}

// ----- DOM RENDERING -----
function updateScoreDisplay() {
    const el = document.getElementById('global-score');
    if(el) el.innerText = `${state.globalScore} Punts`;
}

function renderSystemsGrid() {
    const grid = document.getElementById('systems-grid');
    grid.innerHTML = '';
    
    GAME_DATA.forEach(system => {
        const isCompleted = state.completedSystems.includes(system.id);
        
        const card = document.createElement('div');
        card.className = `system-card ${isCompleted ? 'completed' : ''}`;
        card.style.setProperty('--system-color', system.color);
        
        // Si està completat, canviem color i icona
        const iconName = isCompleted ? 'check-circle' : system.icon;
        const opacity = isCompleted ? '0.6' : '1';
        
        card.innerHTML = `
            <div class="system-icon" style="opacity: ${opacity}">
                <i data-lucide="${iconName}"></i>
            </div>
            <h3 style="opacity: ${opacity}">${system.title}</h3>
            <p style="opacity: ${opacity}">${system.description}</p>
            ${isCompleted ? '<div class="completion-badge" style="color:var(--neon-green); font-size: 0.8rem; margin-top: auto;">✓ Superat</div>' : ''}
        `;
        
        // Click només si no està completat (podríem deixar-los repetir)
        card.onclick = () => {
            if(!isCompleted) {
                startSystemQuizzes(system.id);
            }
        };
        
        grid.appendChild(card);
    });
}

// ----- MINIJOC ENGINE -----
function startSystemQuizzes(systemId) {
    state.currentSystemId = systemId;
    state.currentQuizIndex = 0;
    renderCurrentQuiz();
    showScreen('screen-minigame');
}

function renderCurrentQuiz() {
    const system = GAME_DATA.find(s => s.id === state.currentSystemId);
    if(!system) return;
    
    // Hem acabat tots els mini jocs d'aquest sistema?
    if (state.currentQuizIndex >= system.quizzes.length) {
        completeSystem(system.id);
        return;
    }
    
    const quiz = system.quizzes[state.currentQuizIndex];
    document.getElementById('minigame-title').innerText = `${system.title} - ${quiz.gameName}`;
    
    // Update progress bar
    const progressPerc = (state.currentQuizIndex / system.quizzes.length) * 100;
    document.getElementById('minigame-progress').style.width = `${progressPerc}%`;
    document.getElementById('minigame-progress').style.background = system.color;
    
    const container = document.getElementById('minigame-content');
    container.innerHTML = ''; // Netegem
    
    const isClinical = quiz.type === 'clinical';
    
    const card = document.createElement('div');
    card.className = 'question-card fade-in';
    
    if(isClinical) {
        card.innerHTML = `
            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--neon-purple); margin-bottom: 1rem; display: flex; align-items:center; justify-content:center; gap: 0.5rem;">
                    <i data-lucide="clipboard-list"></i> Historial Clínic
                </h3>
                <p style="font-size: 1.1rem; line-height: 1.6; text-align: left; background: rgba(0,0,0,0.2); padding: 1.5rem; border-left: 4px solid var(--neon-purple); border-radius: 4px;">${quiz.symptoms}</p>
                <h4 style="margin-top: 2rem; color: var(--text-secondary);">Quin és el teu diagnòstic, Doctor/a?</h4>
            </div>
        `;
    } else {
        card.innerHTML = `
            <p style="margin-bottom: 2rem; font-weight: 500;">${quiz.question}</p>
        `;
    }
    
    const optionsGrid = document.createElement('div');
    optionsGrid.className = 'options-grid';
    
    quiz.options.forEach((optText, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = optText;
        btn.onclick = () => handleAnswer(index, btn);
        optionsGrid.appendChild(btn);
    });
    
    card.appendChild(optionsGrid);
    container.appendChild(card);
    
    if(typeof lucide !== 'undefined') lucide.createIcons();
}

function handleAnswer(selectedIndex, btnElement) {
    const system = GAME_DATA.find(s => s.id === state.currentSystemId);
    const quiz = system.quizzes[state.currentQuizIndex];
    
    // Disable all options
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach(btn => btn.disabled = true);
    
    if (selectedIndex === quiz.correctIndex) {
        // Correct Answer
        btnElement.classList.add('correct');
        // Effect
        btnElement.innerHTML += ' <i data-lucide="check" style="float: right"></i>';
        state.globalScore += 100;
        updateScoreDisplay();
        
        // Pass to next quiz after a delay
        setTimeout(() => {
            state.currentQuizIndex++;
            renderCurrentQuiz();
        }, 1500);
        
    } else {
        // Wrong Answer
        btnElement.classList.add('wrong');
        btnElement.innerHTML += ' <i data-lucide="x" style="float: right"></i>';
        
        // Show correct
        allBtns[quiz.correctIndex].classList.add('correct');
        
        // Penalize slightly
        state.globalScore = Math.max(0, state.globalScore - 20);
        updateScoreDisplay();
        
        // Try next anyway after a larger delay to read the correct answer
        setTimeout(() => {
            state.currentQuizIndex++;
            renderCurrentQuiz();
        }, 3000);
    }
    
    if(typeof lucide !== 'undefined') lucide.createIcons();
}

function completeSystem(systemId) {
    state.completedSystems.push(systemId);
    state.globalScore += 500; // Bonus per completar l'aparell sencer
    updateScoreDisplay();
    
    // Check if we finished the whole game
    if (state.completedSystems.length === GAME_DATA.length) {
        showFinalReport();
    } else {
        goBackToSystems();
        renderSystemsGrid(); // Update checkmarks
    }
}

function showFinalReport() {
    showScreen('screen-report');
    const details = document.getElementById('report-details');
    details.innerHTML = `
        <div style="background: rgba(255,255,255,0.05); padding: 2rem; border-radius: 12px; margin: 2rem 0; text-align: center;">
            <p style="font-size: 1.2rem; color: var(--text-secondary); margin-bottom: 0.5rem;">Resultats del Doctor/a: <br><strong style="color:white; font-size: 1.5rem;">${state.alias}</strong></p>
            <h1 style="font-size: 4rem; color: var(--neon-green); font-family: var(--font-heading); margin-bottom: 2rem;">${state.globalScore} Punts</h1>
            <p style="font-size: 1.1rem; line-height: 1.5;">Has completat amb èxit i diagnosticat els casos clínics dels Aparells de l'Anatomia de 3r d'ESO.</p>
        </div>
    `;
}

function resetGame() {
    state = {
        globalScore: 0,
        currentSystemId: null,
        currentQuizIndex: 0,
        completedSystems: [],
        alias: "Doctor/a Anònim"
    };
    document.getElementById('doctor-alias').value = '';
    updateScoreDisplay();
    showScreen('screen-welcome');
}

// ----- GENERAR PDF -----
function downloadPDF() {
    if (!window.jspdf) {
        alert("S'està carregant la llibreria PDF. Torna a intentar-ho en un segon.");
        return;
    }
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Títol
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("Aventura Medica: Expedient Academic", 20, 20);
    
    // Dades Jugador
    doc.setFontSize(16);
    doc.setFont("helvetica", "normal");
    doc.text(`Metge Especialista en Formacio: ${state.alias}`, 20, 35);
    doc.text(`Puntuacio Global: ${state.globalScore} Punts`, 20, 45);
    
    // Progrés
    doc.setFontSize(14);
    doc.text(`Sistemes Superats: ${state.completedSystems.length} de ${GAME_DATA.length}`, 20, 60);
    
    let yPos = 75;
    GAME_DATA.forEach(sys => {
        const status = state.completedSystems.includes(sys.id) ? "[SUPERAT] Correcte" : "[Pendent]";
        doc.text(`- ${sys.title}: ${status}`, 25, yPos);
        yPos += 10;
        
        // Evitar sortir-se del paper si hi hagues molts minijocs
        if(yPos > 270) {
            doc.addPage();
            yPos = 20;
        }
    });
    
    // Peu de pagina
    doc.setFontSize(10);
    const date = new Date().toLocaleDateString();
    doc.text(`Projecte Cos Huma - Biologia 3r d'ESO - Data: ${date}`, 20, 280);
    
    // Baixar arxiu
    // Sanitize alias
    let safeAlias = state.alias.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    if(safeAlias === "") safeAlias = "anonim";
    doc.save(`expedient_medic_${safeAlias}.pdf`);
}

// Inicialització al carregar
document.addEventListener('DOMContentLoaded', () => {
    updateScoreDisplay();
});
