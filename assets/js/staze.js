const trke = [
    { runda: 1, trka: "Australian GP", datum: "2026-03-08T06:00:00", staza: "Melbourne" },
    { runda: 2, trka: "Chinese GP", datum: "2026-03-15T08:00:00", staza: "Shanghai" },
    { runda: 3, trka: "Japanese GP", datum: "2026-03-29T07:00:00", staza: "Suzuka" },
    { runda: 4, trka: "Miami GP", datum: "2026-05-03T21:30:00", staza: "Miami" },
    { runda: 5, trka: "Canadian GP", datum: "2026-05-24T20:00:00", staza: "Montreal" },
    { runda: 6, trka: "Monaco GP", datum: "2026-06-07T15:00:00", staza: "Monte Carlo" },
    { runda: 7, trka: "Spanish GP", datum: "2026-06-14T15:00:00", staza: "Barcelona" },
    { runda: 8, trka: "Austrian GP", datum: "2026-06-28T15:00:00", staza: "Spielberg" },
    { runda: 9, trka: "British GP", datum: "2026-07-05T16:00:00", staza: "Silverstone" },
    { runda: 10, trka: "Belgian GP", datum: "2026-07-19T15:00:00", staza: "Spa" },
    { runda: 11, trka: "Hungarian GP", datum: "2026-07-26T15:00:00", staza: "Budapest" },
    { runda: 12, trka: "Dutch GP", datum: "2026-08-23T15:00:00", staza: "Zandvoort" },
    { runda: 13, trka: "Italian GP", datum: "2026-09-06T15:00:00", staza: "Monza" },
    { runda: 14, trka: "Madrid GP", datum: "2026-09-13T15:00:00", staza: "Madrid" },
    { runda: 15, trka: "Azerbaijan GP", datum: "2026-09-26T13:00:00", staza: "Baku" },
    { runda: 16, trka: "Singapore GP", datum: "2026-10-11T14:00:00", staza: "Marina Bay" },
    { runda: 17, trka: "United States GP", datum: "2026-10-25T21:00:00", staza: "Austin" },
    { runda: 18, trka: "Mexico City GP", datum: "2026-11-01T21:00:00", staza: "Mexico City" },
    { runda: 19, trka: "Sao Paulo GP", datum: "2026-11-08T18:00:00", staza: "Interlagos" },
    { runda: 20, trka: "Las Vegas GP", datum: "2026-11-21T07:00:00", staza: "Las Vegas" },
    { runda: 21, trka: "Qatar GP", datum: "2026-11-29T18:00:00", staza: "Lusail" },
    { runda: 22, trka: "Abu Dhabi GP", datum: "2026-12-06T14:00:00", staza: "Yas Marina" }
];

function azurirajSve() {
    const sad = new Date().getTime();
    const tabela = document.getElementById('tabela-trka');
    const tajmer = document.getElementById('tajmer-vreme');
    const badge = document.getElementById('sledeca-trka-badge');
    const dot = document.getElementById('nav-live-dot');

    if (tabela) {
        tabela.innerHTML = trke.map(t => {
            const dt = new Date(t.datum);
            const proshla = dt.getTime() < sad;
            return `<tr style="opacity: ${proshla ? '0.4' : '1'}"><td class="fw-bold text-blue italic">R${t.runda}</td><td>${t.trka}</td><td class="small text-white-50 d-none d-md-table-cell">${t.staza}</td><td class="text-danger fw-bold text-end">${dt.toLocaleDateString('sr-RS')}</td></tr>`;
        }).join('');
    }

    const sledeca = trke.find(t => new Date(t.datum).getTime() > sad) || trke[trke.length-1];
    const cilj = new Date(sledeca.datum).getTime();
    const razlika = cilj - sad;

    if (tajmer) {
        if (razlika <= 0 && razlika > -7200000) {
            tajmer.innerText = "TRKA U TOKU!";
            if(dot) dot.classList.add('active');
            if(badge) badge.innerText = "LIVE: " + sledeca.trka;
        } else {
            const d = Math.floor(razlika / 86400000);
            const h = Math.floor((razlika % 86400000) / 3600000);
            const m = Math.floor((razlika % 3600000) / 60000);
            const s = Math.floor((razlika % 60000) / 1000);
            tajmer.innerText = `${d}d ${h}h ${m}m ${s}s`;
            if(dot) dot.classList.remove('active');
            if(badge) badge.innerText = "SLEDEĆA: " + sledeca.trka;
        }
    }
}
setInterval(azurirajSve, 1000);
document.addEventListener('DOMContentLoaded', azurirajSve);