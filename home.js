window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(11, 11, 19, 0.95)';
        navbar.style.borderBottom = '1px solid rgba(255, 51, 102, 0.2)'; 
    } else {
        navbar.style.background = 'rgba(11, 11, 19, 0.6)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
    }
});

const playBtn = document.getElementById('playBtn');
let isPlaying = false;

playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    if (isPlaying) {
        playBtn.textContent = 'Pause';
        playBtn.style.background = '#FF3366'; 
        playBtn.style.borderColor = '#FF3366';
        playBtn.style.color = '#fff';
    } else {
        playBtn.textContent = 'Play';
        playBtn.style.background = 'transparent';
        playBtn.style.borderColor = '#ffffff';
        playBtn.style.color = '#ffffff';
    }
});

const listenBtn = document.querySelector('.hero .btn-primary');
const authModal = document.getElementById('authModal');
const closeModal = document.getElementById('closeModal');
const toggleText = document.getElementById('toggleText');
const modalTitle = document.getElementById('modalTitle');
const authBtn = document.querySelector('.auth-btn');
let isLogin = true;

listenBtn.addEventListener('click', () => {
    authModal.classList.add('active');
});

closeModal.addEventListener('click', () => {
    authModal.classList.remove('active');
});

window.addEventListener('click', (e) => {
    if (e.target === authModal) {
        authModal.classList.remove('active');
    }
});

toggleText.addEventListener('click', (e) => {
    if (e.target.tagName === 'SPAN') {
        isLogin = !isLogin;
        if (isLogin) {
            modalTitle.textContent = 'Welcome to RESONANCE';
            authBtn.textContent = 'Login';
            toggleText.innerHTML = 'New here? <span>Sign up</span>';
        } else {
            modalTitle.textContent = 'Create your Universe';
            authBtn.textContent = 'Sign Up';
            toggleText.innerHTML = 'Already registered? <span>Login</span>';
        }
    }
});

const authForm = document.getElementById('authForm');
const emailInput = authForm.querySelector('input[type="email"]');
const passwordInput = authForm.querySelector('input[type="password"]');

const errorMsg = document.createElement('p');
errorMsg.style.color = '#FF3366';
errorMsg.style.fontSize = '13px';
errorMsg.style.marginBottom = '15px';
errorMsg.style.fontWeight = 'bold';
errorMsg.style.display = 'none';
authForm.insertBefore(errorMsg, authBtn);

authForm.addEventListener('submit', (e) => {
    e.preventDefault(); 

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errorMsg.textContent = "Please enter a valid email address.";
        errorMsg.style.display = 'block';
        return; 
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z\d]).+$/;
    if (!passwordRegex.test(password)) {
        errorMsg.textContent = "Password must have 1 uppercase, 1 lowercase, 1 number, and 1 special character.";
        errorMsg.style.display = 'block';
        return; 
    }

    errorMsg.style.display = 'none';
    
    authBtn.textContent = 'Authenticating...';
    authBtn.style.background = '#00E5FF';
    authBtn.style.color = '#000';
    
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 600);
});