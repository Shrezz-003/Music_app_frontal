// The Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 20) {
        navbar.style.background = 'rgba(11, 11, 19, 0.98)';
        navbar.style.borderBottom = '1px solid rgba(0, 229, 255, 0.3)';
    } else {
        navbar.style.background = 'rgba(11, 11, 19, 0.8)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
    }
});

// The Play Button Toggle
const playBtn = document.getElementById('playBtn');
let isPlaying = false;

if (playBtn) { 
    playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        if (isPlaying) {
            playBtn.textContent = 'Pause';
            playBtn.style.background = '#00E5FF';
            playBtn.style.borderColor = '#00E5FF';
            playBtn.style.color = '#000';
        } else {
            playBtn.textContent = 'Play';
            playBtn.style.background = 'transparent';
            playBtn.style.borderColor = '#ffffff';
            playBtn.style.color = '#ffffff';
        }
    });
}

// The Live Search Engine!
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const allCards = document.querySelectorAll('.genre-card, .dash-card, .lib-card'); 

function filterCards() {
    const query = searchInput.value.toLowerCase().trim();
    
    allCards.forEach(card => {
        const title = card.querySelector('h3, h4'); 
        if (title) {
            card.style.display = title.textContent.toLowerCase().includes(query) ? '' : 'none';
        }
    });
}


searchInput.addEventListener('input', filterCards);
searchBtn.addEventListener('click', filterCards);