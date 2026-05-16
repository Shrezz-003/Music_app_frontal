// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 20) {
        navbar.style.background = 'rgba(11, 11, 19, 0.98)';
        navbar.style.borderBottom = '1px solid rgba(255, 51, 102, 0.3)';
    } else {
        navbar.style.background = 'rgba(11, 11, 19, 0.8)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
    }
});

// Master Play Button Logic
const mainPlayBtn = document.getElementById('mainPlayBtn');
const featuredPlayBtn = document.getElementById('featuredPlayBtn');
let isPlaying = false;

function togglePlay() {
    isPlaying = !isPlaying;
    if (isPlaying) {
        mainPlayBtn.textContent = '❚❚'; 
        mainPlayBtn.style.transform = 'scale(1.05)';
        mainPlayBtn.style.boxShadow = '0 0 15px rgba(255,255,255,0.4)';
        featuredPlayBtn.textContent = 'Pause Mix';
    } else {
        mainPlayBtn.textContent = '▶'; 
        mainPlayBtn.style.transform = 'scale(1)';
        mainPlayBtn.style.boxShadow = 'none';
        featuredPlayBtn.textContent = 'Play Mix';
    }
}

mainPlayBtn.addEventListener('click', togglePlay);
featuredPlayBtn.addEventListener('click', togglePlay);

// Volume Bar Logic
const volBar = document.querySelector('.vol-bar');
const volFill = document.querySelector('.vol-fill');

volBar.addEventListener('click', (e) => {
    const clickPosition = e.offsetX;
    const totalWidth = volBar.clientWidth;
    const newVolume = Math.round((clickPosition / totalWidth) * 100);
    volFill.style.width = `${newVolume}%`;
});