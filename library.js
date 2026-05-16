const bgAudio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'); 
bgAudio.volume = 0.6;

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

const filterBtns = document.querySelectorAll('.filter-btn');
const libCards = document.querySelectorAll('.lib-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        libCards.forEach(card => {
            if (filterValue === 'all') {
                card.style.display = card.classList.contains('wide-card') ? 'flex' : 'block';
            } else {
                if (card.classList.contains(`item-${filterValue}`)) {
                    card.style.display = card.classList.contains('wide-card') ? 'flex' : 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

const mainPlayBtn = document.getElementById('mainPlayBtn');
let isPlaying = false;

mainPlayBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    if (isPlaying) {
        bgAudio.play();
        mainPlayBtn.textContent = '❚❚'; 
        mainPlayBtn.style.transform = 'scale(1.05)';
        mainPlayBtn.style.boxShadow = '0 0 15px rgba(255,255,255,0.4)';
    } else {
        bgAudio.pause();
        mainPlayBtn.textContent = '▶'; 
        mainPlayBtn.style.transform = 'scale(1)';
        mainPlayBtn.style.boxShadow = 'none';
    }
});

const volBar = document.querySelector('.vol-bar');
const volFill = document.querySelector('.vol-fill');

volBar.addEventListener('click', (e) => {
    const clickPosition = e.offsetX;
    const totalWidth = volBar.clientWidth;
    const newVolume = Math.round((clickPosition / totalWidth) * 100);
    volFill.style.width = `${newVolume}%`;
    bgAudio.volume = newVolume / 100;
});