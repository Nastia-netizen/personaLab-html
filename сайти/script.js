


if (document.getElementById('face-box')) {
    
    const skinColors = ['#C68642', '#FFDFC4', '#F0C27F', '#8D5524', '#4A2912'];
    const eyesList = ['◉ ◉', '◎ ◎', '○ ○', '▷ ◁', '◐ ◑'];
    const noseList = ['‿', 'ω', '∇', 'o', 'v', '>', '<'];
    const mouthList = ['⌣', '—', '⌢', '∪', 'ᵕ', 'ᗜ', 'м', 'w'];

  
    let skinIndex = 0;
    let eyesIndex = 0;
    let noseIndex = 0;
    let mouthIndex = 0;


    // --- ЗМІННІ ІСТОРІЇ (Undo/Redo) ---
    let history = []; 
    let historyIndex = -1; 


    const actionSounds = [
        'sounds/sound1.mp3',
        'sounds/sound2.mp3',
        'sounds/sound3.mp3',
        'sounds/sound4.mp3',
        'sounds/sound5.mp3'
    ];

    function playRandomSound() {
       
        const randomIndex = Math.floor(Math.random() * actionSounds.length);
        // Створюємо аудіо-плеєр у пам'яті браузера і запускаємо звук
        const audio = new Audio(actionSounds[randomIndex]);
        audio.play();
    }

    
    const faceBox = document.getElementById('face-box');
    const faceEyes = document.getElementById('face-eyes');
    const faceNose = document.getElementById('face-nose');
    const faceMouth = document.getElementById('face-mouth');


    // Функція 1: Відмальовує обличчя на основі поточних індексів
    function updateFace() {
        faceBox.style.backgroundColor = skinColors[skinIndex];
        faceEyes.textContent = eyesList[eyesIndex];
        faceNose.textContent = noseList[noseIndex];
        faceMouth.textContent = mouthList[mouthIndex];
    }

    // Функція 2: Зберігає поточний стан в історію (для Undo/Redo)
    function saveToHistory() {
        // поточні індексів
        const state = { skinIndex, eyesIndex, noseIndex, mouthIndex };
        
        // Видаляємо всі майбутні стани (якщо ми зробили Undo і почали малювати заново)
        history = history.slice(0, historyIndex + 1);
        
        // Додаємо новий стан в кінець історії
        history.push(state);
        
        // Збільшуємо вказівник на поточний стан
        historyIndex++;
    }

    // --- ОБРОБНИКИ КЛІКІВ (ЛІВА ПАНЕЛЬ - ІНСТРУМЕНТИ) ---

    // Функція, яка підсвічує активний інструмент
    function setActiveTool(buttonId) {
        // Шукаємо всі кнопки саме в лівій колонці нашого ретро-редактора
        document.querySelectorAll('.column-left .retro-btn').forEach(btn => {
            btn.classList.remove('active'); // Віджимаємо всі
        });
        // "Натискаємо" тільки ту, на яку щойно клікнули
        document.getElementById(buttonId).classList.add('active');
    }

    // Клік: Шкіра
    document.getElementById('btn-skin').addEventListener('click', function() {
        setActiveTool('btn-skin');
        skinIndex = (skinIndex + 1) % skinColors.length; // Переходимо до наступного
        updateFace();
        saveToHistory(); // Зберігаємо нове обличчя в історію
    });

    // Клік: Очі
    document.getElementById('btn-eyes').addEventListener('click', function() {
        setActiveTool('btn-eyes');
        eyesIndex = (eyesIndex + 1) % eyesList.length;
        updateFace();
        saveToHistory();
    });

    // Клік: Ніс
    document.getElementById('btn-nose').addEventListener('click', function() {
        setActiveTool('btn-nose');
        noseIndex = (noseIndex + 1) % noseList.length;
        updateFace();
        saveToHistory();
    });

    // Клік: Рот
    document.getElementById('btn-mouth').addEventListener('click', function() {
        setActiveTool('btn-mouth');
        mouthIndex = (mouthIndex + 1) % mouthList.length;
        updateFace();
        saveToHistory();
    });

// --- ОБРОБНИКИ КЛІКІВ (ПРАВА ПАНЕЛЬ - ДІЇ) ---

    // Кнопка Undo
    document.getElementById('btn-undo').addEventListener('click', function() {
        if (historyIndex > 0) {
            playRandomSound();
            
            historyIndex--; 
            const state = history[historyIndex]; 
            
            skinIndex = state.skinIndex;
            eyesIndex = state.eyesIndex;
            noseIndex = state.noseIndex;
            mouthIndex = state.mouthIndex;
            
            updateFace(); 
        }
    });

    // Кнопка Redo
    document.getElementById('btn-redo').addEventListener('click', function() {
        if (historyIndex < history.length - 1) {
            playRandomSound(); 

            historyIndex++; 
            const state = history[historyIndex];
            
            skinIndex = state.skinIndex;
            eyesIndex = state.eyesIndex;
            noseIndex = state.noseIndex;
            mouthIndex = state.mouthIndex;
            
            updateFace();
        }
    });
    // Кнопка РАНДОМАЙЗЕР
    document.getElementById('btn-random').addEventListener('click', function() {
        // Отримуємо випадкові індекси
        skinIndex = Math.floor(Math.random() * skinColors.length);
        eyesIndex = Math.floor(Math.random() * eyesList.length);
        noseIndex = Math.floor(Math.random() * noseList.length);
        mouthIndex = Math.floor(Math.random() * mouthList.length);
        
        updateFace();
        saveToHistory(); // Зберігаємо рандомний стан
    });

   
    document.getElementById('btn-save').addEventListener('click', function() {
        alert('💾 Колись функція збереження буде реалізована...');
    });

   document.getElementById('btn-help').addEventListener('click', function() {
        window.open('guide.html', '_blank');
    });

    
    // Зберігаємо початковий стан при завантаженні
    saveToHistory();
}

// 2. ПРОФІЛЬ (ФОРМИ, ПАРОЛІ ТА ПАСХАЛКА)

if (document.getElementById('btn-tab-login')) {

    const btnLogin = document.getElementById('btn-tab-login');
    const btnRegister = document.getElementById('btn-tab-register');
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');
    const authBox = document.querySelector('.auth-container');
    const dashboard = document.getElementById('user-dashboard');
    const welcomeName = document.getElementById('welcome-name');
    const logoutBtn = document.getElementById('btn-logout');

    const savedName = localStorage.getItem('userName');
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    if (isLoggedIn === 'true') {
        authBox.style.display = 'none';
        dashboard.style.display = 'block';
        if (savedName) welcomeName.textContent = `Вітаємо, ${savedName}!`;
    }

    formLogin.addEventListener('submit', function(e) {
        e.preventDefault();
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', 'Користувач'); 
        welcomeName.textContent = `Вітаємо, Користувач!`;
        authBox.style.display = 'none';
        dashboard.style.display = 'block';
    });

    formRegister.addEventListener('submit', function(e) {
        e.preventDefault();
        const userName = document.querySelector('input[placeholder="Ваше ім\'я"]').value;
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', userName);
        welcomeName.textContent = `Вітаємо, ${userName}!`;
        authBox.style.display = 'none';
        dashboard.style.display = 'block';
    });

    logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userName');
        dashboard.style.display = 'none';
        authBox.style.display = 'block';
    });

    btnRegister.addEventListener('click', function() {
        formLogin.style.display = 'none';
        formRegister.style.display = 'block';
        btnLogin.classList.remove('active');
        btnRegister.classList.add('active');
    });

    btnLogin.addEventListener('click', function() {
        formRegister.style.display = 'none';
        formLogin.style.display = 'block';
        btnRegister.classList.remove('active');
        btnLogin.classList.add('active');
    });

    const toggleButtons = document.querySelectorAll('.toggle-password');
    toggleButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const targetId = button.getAttribute('data-target');
            const passwordInput = document.getElementById(targetId);
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                button.textContent = '🙈';
            } else {
                passwordInput.type = 'password';
                button.textContent = '👁️';
            }
        });
    });

    const bioInput = document.getElementById('user-bio');
    const counterText = document.getElementById('char-counter');
    const maxLength = 100;
    bioInput.addEventListener('input', function() {
        const currentLength = bioInput.value.length;
        counterText.textContent = `${currentLength} / ${maxLength} символів`;
        if (currentLength >= 90) counterText.classList.add('text-danger');
        else counterText.classList.remove('text-danger');
    });
}


const siteLogo = document.querySelector('.header_nav img');
if (siteLogo) {
    let clickCount = 0;
    let clickTimer;
    siteLogo.style.cursor = 'pointer';
    siteLogo.addEventListener('click', function() {
        clickCount++;
        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => clickCount = 0, 2000);
        if (clickCount === 5) {
            siteLogo.style.transition = 'transform 1s ease-in-out';
            siteLogo.style.transform = 'rotate(360deg)';
            setTimeout(() => {
                alert('✨ Пасхалка ✨');
                siteLogo.style.transform = 'rotate(0deg)';
                clickCount = 0;
            }, 1000);
        }
    });
}