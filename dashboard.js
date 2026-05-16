// 🎵 INJECT THE AUDIO ENGINE HERE 🎵
const bgAudio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'); 
bgAudio.volume = 0.6; // Default volume is 60%

// Make the greeting dynamic based on the user's actual local time
const greetingElement = document.getElementById('greeting');
const hour = new Date().getHours();

if (hour < 12) {
    greetingElement.textContent = 'Good Morning';
} else if (hour < 18) {
    greetingElement.textContent = 'Good Afternoon';
} else {
    greetingElement.textContent = 'Good Evening';
}

// Master Play Button Logic
const mainPlayBtn = document.getElementById('mainPlayBtn');
let isPlaying = false;

mainPlayBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    if (isPlaying) {
        bgAudio.play(); // BLAST THE MUSIC!
        mainPlayBtn.textContent = '❚❚'; 
        mainPlayBtn.style.transform = 'scale(1.05)';
        mainPlayBtn.style.boxShadow = '0 0 15px rgba(255,255,255,0.4)';
    } else {
        bgAudio.pause(); // FREEZE THE MUSIC!
        mainPlayBtn.textContent = '▶'; 
        mainPlayBtn.style.transform = 'scale(1)';
        mainPlayBtn.style.boxShadow = 'none';
    }
});

// Interactive Volume Slider Magic
const volBar = document.querySelector('.vol-bar');
const volFill = document.querySelector('.vol-fill');

volBar.addEventListener('click', (e) => {
    const clickPosition = e.offsetX;
    const totalWidth = volBar.clientWidth;
    
    // Calculate the percentage
    const newVolume = Math.round((clickPosition / totalWidth) * 100);
    volFill.style.width = `${newVolume}%`;
    
    // Actually change the music volume (HTML5 Audio uses 0.0 to 1.0)
    bgAudio.volume = newVolume / 100; 
});