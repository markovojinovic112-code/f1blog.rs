// --- KONFIGURACIJA ---
const MOJ_EMAIL = "marko.vojinovic112@gmail.com";
const DEFAULT_SLIKA = "assets/img/default-f1.png"; // Stavi neku sliku kacige ovde

// --- LOGIKA ZA NAVIGACIJU I PROFIL ---
document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('f1_user'));
    const authSection = document.getElementById('auth-section');

    if (authSection) {
        if (user) {
            // Uzimamo sliku korisnika ili stavljamo default F1 sliku
            const userImg = user.slika || DEFAULT_SLIKA;
            
            authSection.innerHTML = `
                <div class="d-flex align-items-center">
                    <img src="${userImg}" style="width: 30px; height: 30px; border-radius: 50%; object-fit: cover; border: 1px solid #007bff;" class="me-2 shadow-sm">
                    <a href="profile.html" class="text-blue fw-bold small me-2 italic text-decoration-none" title="Moj Profil">
                        @${user.ime.toUpperCase()}
                    </a>
                    <button onclick="odjaviSe()" class="btn btn-sm btn-outline-danger px-1 py-0 fw-bold" style="font-size: 10px;">X</button>
                </div>
            `;
            
            // Prikaz admin panela
            const adminPanel = document.getElementById('admin-panel');
            if (adminPanel && user.email === MOJ_EMAIL) adminPanel.classList.remove('d-none');
            
            // Prikaz chat polja (Live Hub)
            const chatInputArea = document.getElementById('chat-input-area');
            if (chatInputArea) chatInputArea.classList.remove('d-none');
            
            const chatNoLogin = document.getElementById('chat-no-login');
            if (chatNoLogin) chatNoLogin.classList.add('d-none');
        } else {
            authSection.innerHTML = `<a href="login.html" class="btn btn-outline-primary btn-sm fw-bold italic px-3">PRIJAVA</a>`;
        }
    }
});

// --- REGISTRACIJA ---
function registracija(e) {
    e.preventDefault();
    const ime = document.getElementById('reg-ime').value;
    const email = document.getElementById('reg-email').value;
    const pass = document.getElementById('reg-pass').value;

    const noviUser = { 
        ime, 
        email, 
        pass, 
        slika: "", 
        opis: "Novi vozač u Paddock-u 🏎️" 
    };
    
    localStorage.setItem('f1_user', JSON.stringify(noviUser));
    alert("Uspešno! Dobrodošao u tim.");
    window.location.href = 'login.html';
}

// --- PRIJAVA ---
function prijava(e) {
    e.preventDefault();
    const emailInput = document.getElementById('login-email').value;
    const passInput = document.getElementById('login-pass').value;
    const user = JSON.parse(localStorage.getItem('f1_user'));

    if (user && user.email === emailInput && user.pass === passInput) {
        window.location.href = 'index.html';
    } else {
        alert("Podaci se ne poklapaju!");
    }
}

// --- RESET LOZINKE ---
function resetujLozinku(e) {
    e.preventDefault();
    const emailInput = document.getElementById('reset-email').value;
    const novaLozinka = document.getElementById('reset-pass').value;
    let user = JSON.parse(localStorage.getItem('f1_user'));

    if (user && user.email === emailInput) {
        user.pass = novaLozinka;
        localStorage.setItem('f1_user', JSON.stringify(user));
        alert("Lozinka uspešno promenjena!");
        window.location.href = 'login.html';
    } else {
        alert("Korisnik nije pronađen.");
    }
}

// --- ODJAVA ---
function odjaviSe() {
    localStorage.removeItem('f1_user');
    window.location.href = 'index.html';
}