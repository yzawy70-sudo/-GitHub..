// ========== التنقل ==========
function initNav() {
    document.querySelectorAll('.nav-btn, .subject-card').forEach(btn => {
        btn.onclick = () => {
            const page = btn.getAttribute('data-page');
            if (!page) return;
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById(page).classList.add('active');
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            const activeBtn = document.querySelector(`.nav-btn[data-page="${page}"]`);
            if (activeBtn) activeBtn.classList.add('active');
        };
    });
}

// ========== تشغيل الفيديو ==========
function initVideos() {
    document.querySelectorAll('.lesson-card').forEach(card => {
        const url = card.getAttribute('data-url');
        const btn = card.querySelector('button');
        if (url) {
            const clickHandler = () => openVideo(url, card.querySelector('h3')?.innerText || 'الدرس');
            card.onclick = clickHandler;
            if (btn) btn.onclick = (e) => { e.stopPropagation(); clickHandler(); };
        }
    });
}

function openVideo(url, title) {
    const modal = document.getElementById('videoModal');
    const modalTitle = document.getElementById('modalTitle');
    const videoFrame = document.getElementById('videoFrame');
    modalTitle.innerHTML = `▶️ ${title}`;
    videoFrame.src = url + "?autoplay=1";
    modal.style.display = 'flex';
}

// ========== آلة حاسبة متطورة ==========
let calcExp = '0', calcScreen;
function updateScreen() { if (calcScreen) calcScreen.innerText = calcExp; }
function handleCalc(v) {
    if (v === '=') {
        try {
            let expr = calcExp.replace(/×/g, '*').replace(/÷/g, '/').replace(/\^/g, '**').replace(/√/g, 'Math.sqrt');
            let result = eval(expr);
            calcExp = result.toString();
        } catch(e) { calcExp = 'خطأ'; }
        updateScreen();
    } else if (v === 'C') { calcExp = '0'; updateScreen(); }
    else if (v === 'π') { calcExp = (calcExp === '0') ? Math.PI.toString() : calcExp + '*3.14159'; updateScreen(); }
    else if (v === 'e') { calcExp = (calcExp === '0') ? Math.E.toString() : calcExp + '*2.71828'; updateScreen(); }
    else if (v === '√') { calcExp = `Math.sqrt(${calcExp})`; updateScreen(); }
    else {
        if (calcExp === '0' && v !== '.') calcExp = v;
        else calcExp += v;
        updateScreen();
    }
}
function initCalc() { calcScreen = document.getElementById('calcScreen'); updateScreen(); document.querySelectorAll('.c-btn').forEach(btn => { const val = btn.getAttribute('data-val'); if(val) btn.onclick = () => handleCalc(val); }); }

// ========== مؤقت ==========
let timerSec = 25*60, timerInt = null, timerRunning = false;
function updateTimer() { const d = document.getElementById('timerDisplay'); if(d){ const m=Math.floor(timerSec/60), s=timerSec%60; d.innerText=`${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`; } }
function startTimer() { if(timerInt) clearInterval(timerInt); timerRunning=true; timerInt=setInterval(()=>{ if(timerSec>0 && timerRunning) timerSec--, updateTimer(); else if(timerSec===0) clearInterval(timerInt), alert('⏰ انتهى الوقت!'), timerInt=null, timerRunning=false; },1000); }
function pauseTimer() { timerRunning=false; if(timerInt) clearInterval(timerInt); timerInt=null; }
function resetTimer() { if(timerInt) clearInterval(timerInt); timerInt=null; timerRunning=false; timerSec=25*60; updateTimer(); }
function setTimer(m) { if(timerInt) clearInterval(timerInt); timerInt=null; timerRunning=false; timerSec=m*60; updateTimer(); }
function initTimer() { updateTimer(); document.getElementById('startTimer')?.addEventListener('click', startTimer); document.getElementById('pauseTimer')?.addEventListener('click', pauseTimer); document.getElementById('resetTimer')?.addEventListener('click', resetTimer); document.querySelectorAll('.preset').forEach(b=>b.addEventListener('click',()=>setTimer(parseInt(b.getAttribute('data-m'))))); }

// ========== مهام ==========
let tasks = [];
function loadTasks() { const s = localStorage.getItem('saraTasks'); if(s) tasks = JSON.parse(s); renderTasks(); }
function saveTasks() { localStorage.setItem('saraTasks', JSON.stringify(tasks)); }
function renderTasks() { const c = document.getElementById('tasksList'); if(!c) return; c.innerHTML = ''; tasks.forEach((t,i)=>{ const d=document.createElement('div'); d.className=`task-item ${t.done?'completed':''}`; d.innerHTML=`<span class="task-text" onclick="toggleTask(${i})">${t.text}</span><button class="del-task" onclick="delTask(${i})">🗑️</button>`; c.appendChild(d); }); }
function addTask(t) { if(t.trim()){ tasks.push({text:t.trim(),done:false}); saveTasks(); renderTasks(); } }
function toggleTask(i) { tasks[i].done=!tasks[i].done; saveTasks(); renderTasks(); }
function delTask(i) { tasks.splice(i,1); saveTasks(); renderTasks(); }
function initTasks() { document.getElementById('addTaskBtn')?.addEventListener('click',()=>{ const inp=document.getElementById('taskInput'); if(inp){ addTask(inp.value); inp.value=''; } }); loadTasks(); }
window.toggleTask = toggleTask; window.delTask = delTask;

// ========== أدوات ==========
function initTools() {
    document.querySelectorAll('.tool-tab').forEach(tab => {
        tab.onclick = () => {
            const tool = tab.getAttribute('data-tool');
            document.querySelectorAll('.tool-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            document.querySelectorAll('.tool-panel').forEach(p => p.classList.remove('active'));
            document.getElementById(`${tool}Panel`).classList.add('active');
        };
    });
}

// ========== نافذة فيديو ==========
function initModal() {
    const modal = document.getElementById('videoModal');
    const closeBtn = document.querySelector('.close-modal');
    if (closeBtn) closeBtn.onclick = () => { modal.style.display = 'none'; document.getElementById('videoFrame').src = ''; };
    window.onclick = (e) => { if (e.target === modal) { modal.style.display = 'none'; document.getElementById('videoFrame').src = ''; } };
}

// ========== تشغيل القرآن ==========
function initQuran() { const q = document.getElementById('quranAudio'); if(q) q.volume = 0.5; }

// ========== التهيئة ==========
function init() { initNav(); initVideos(); initCalc(); initTimer(); initTasks(); initTools(); initModal(); initQuran(); }
window.addEventListener('DOMContentLoaded', init);