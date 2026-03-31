const MOJ_EMAIL = "marko.vojinovic112@gmail.com"; 

document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('f1_user'));
    // Provera Admina
    if (user && user.email === MOJ_EMAIL) {
        const p = document.getElementById('admin-panel');
        if (p) p.classList.remove('d-none');
    }
    ucitajLive();
});

// Čisti ID-eve ako nalepiš ceo YT link
function ocistiID(input) {
    if (!input || input.includes('http')) return input; 
    if (input.includes('v=')) return input.split('v=')[1].split('&')[0];
    return input.trim();
}

function sacuvajPrenos() {
    const vIn = document.getElementById('new-video-id').value;
    const aIn = document.getElementById('new-audio-url').value;
    const hIn = document.getElementById('new-high-id').value;

    let vFinal = vIn.includes('http') ? vIn : `https://www.youtube.com/embed/${ocistiID(vIn)}`;
    let hFinal = hIn.includes('http') ? hIn : `https://www.youtube.com/embed/${ocistiID(hIn)}`;

    const config = { v: vFinal, a: aIn || "", h: hFinal };
    localStorage.setItem('f1_live_config', JSON.stringify(config));
    alert("Live Hub osvežen!"); 
    window.location.reload();
}

function ucitajLive() {
    const c = JSON.parse(localStorage.getItem('f1_live_config'));
    if (c) {
        if(c.v) document.getElementById('main-video').src = c.v;
        if(c.h) document.getElementById('highlights-video').src = c.h;
        const audio = document.getElementById('main-audio');
        if(c.a && audio) { audio.src = c.a; audio.load(); }
    } else {
        // Default video ako nema ništa u memoriji
        document.getElementById('main-video').src = "https://www.youtube.com/embed/live_stream?channel=UCB_qr75-ydFVKSF9Dmo6izg";
    }
}

function posaljiLivePoruku(e) {
    e.preventDefault();
    const u = JSON.parse(localStorage.getItem('f1_user'));
    const i = document.getElementById('live-chat-input');
    const b = document.getElementById('live-chat-box');
    
    if(!u || !i.value.trim()) return;

    b.innerHTML += `
        <div class="mb-2 p-1 border-start border-primary">
            <small class="text-blue fw-bold italic">@${u.ime.toUpperCase()}:</small> 
            <span class="text-white">${i.value}</span>
        </div>`;
    
    i.value = ""; 
    b.scrollTop = b.scrollHeight;
}