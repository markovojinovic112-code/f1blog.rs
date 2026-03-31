// 1. DYNAMIC THEME ENGINE (USKLAĐENO SA GLOBALNOM TEMOM)
function changeTheme(color) {
    document.documentElement.style.setProperty('--f1-main', color);
    // Koristimo isti ključ 'f1_global_theme' kao u global-theme.js
    localStorage.setItem('f1_global_theme', color);
}

// Provera boje odmah pri učitavanju skripte
if(localStorage.getItem('f1_global_theme')) {
    changeTheme(localStorage.getItem('f1_global_theme'));
}
// 2. TVOJA POSTAVA 2026 - OVDE MENJAŠ POENE (pts)
const f1Grid2026 = [
    { name: "Max Verstappen", team: "Red Bull", pts: 0 },
    { name: "Isack Hadjar", team: "Red Bull", pts: 0 },
    { name: "Charles Leclerc", team: "Ferrari", pts: 0 },
    { name: "Lewis Hamilton", team: "Ferrari", pts: 0 },
    { name: "George Russell", team: "Mercedes", pts: 0 },
    { name: "Kimi Antonelli", team: "Mercedes", pts: 0 },
    { name: "Lando Norris", team: "McLaren", pts: 0 },
    { name: "Oscar Piastri", team: "McLaren", pts: 0 },
    { name: "Fernando Alonso", team: "Aston Martin", pts: 0 },
    { name: "Lance Stroll", team: "Aston Martin", pts: 0 },
    { name: "Pierre Gasly", team: "Alpine", pts: 0 },
    { name: "Franco Colapinto", team: "Alpine", pts: 0 },
    { name: "Carlos Sainz", team: "Williams", pts: 0 },
    { name: "Alex Albon", team: "Williams", pts: 0 },
    { name: "Oliver Bearman", team: "Haas", pts: 0 },
    { name: "[TBC]", team: "Haas", pts: 0 },
    { name: "Liam Lawson", team: "Racing Bulls", pts: 0 },
    { name: "Arvid Lindblad", team: "Racing Bulls", pts: 0 },
    { name: "Nico Hulkenberg", team: "Audi", pts: 0 },
    { name: "Gabriel Bortoleto", team: "Audi", pts: 0 },
    { name: "Sergio Perez", team: "Cadillac", pts: 0 },
    { name: "Valtteri Bottas", team: "Cadillac", pts: 0 }
];

function loadStandings() {
    const list = document.getElementById('standings-list');
    if(!list) return;

    // AUTOMATSKO SORTIRANJE: Vozač sa najviše poena ide na vrh
    const sorted = [...f1Grid2026].sort((a, b) => b.pts - a.pts);

    list.innerHTML = sorted.map((d, i) => `
        <div class="d-flex justify-content-between border-bottom border-secondary py-2" style="font-size: 0.85rem;">
            <div class="d-flex align-items-center">
                <span class="me-2 fw-bold text-blue" style="min-width: 25px; font-family: 'Orbitron';">${i + 1}</span>
                <div>
                    <div class="fw-bold text-white" style="line-height: 1.2;">${d.name}</div>
                    <div class="text-white-50" style="font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.5px;">${d.team}</div>
                </div>
            </div>
            <div class="d-flex align-items-center fw-bold text-blue" style="font-family: 'Orbitron';">${d.pts}</div>
        </div>
    `).join('') + `<div class="text-center mt-3"><small class="text-white-50 italic" style="font-size:0.6rem;">Ažurirano: 2026 Sezona</small></div>`;
}

// 3. PICK-EM (Glasanje)
const pollDrivers = ["Verstappen", "Hamilton", "Leclerc", "Norris", "Russell", "Alonso"];
function initPoll() {
    const pollOptions = document.getElementById('poll-options');
    if(!pollOptions) return;
    pollOptions.innerHTML = `<div class="row g-2">` + pollDrivers.map(d => `
        <div class="col-6"><button class="btn btn-outline-light btn-sm w-100 italic fw-bold py-2" style="font-size: 0.7rem;" onclick="vote('${d}')">${d.toUpperCase()}</button></div>
    `).join('') + `</div>`;
}

function vote(driver) {
    let votes = JSON.parse(localStorage.getItem('f1_votes')) || { Verstappen: 10, Hamilton: 10, Leclerc: 10, Norris: 10, Russell: 5, Alonso: 5 };
    if(localStorage.getItem('has_voted')) return alert("Prognoza je već poslata!");
    votes[driver]++;
    localStorage.setItem('f1_votes', JSON.stringify(votes));
    localStorage.setItem('has_voted', 'true');
    showResults();
}

function showResults() {
    const votes = JSON.parse(localStorage.getItem('f1_votes'));
    if(!votes) return;
    const total = Object.values(votes).reduce((a, b) => a + b, 0);
    const resultsDiv = document.getElementById('poll-results');
    const optionsDiv = document.getElementById('poll-options');
    if(optionsDiv) optionsDiv.classList.add('d-none');
    if(resultsDiv) {
        resultsDiv.classList.remove('d-none');
        resultsDiv.innerHTML = Object.keys(votes).map(key => {
            const percent = Math.round((votes[key] / total) * 100);
            return `<div class="mb-2">
                <div class="d-flex justify-content-between mb-1 small"><span class="fw-bold italic text-uppercase">${key}</span><span class="text-blue">${percent}%</span></div>
                <div class="poll-bar-container" style="height: 6px; background: #222;"><div class="poll-bar-fill" style="width:${percent}%; background: var(--f1-main); height: 100%;"></div></div>
            </div>`;
        }).join('') + `<center><button class="btn btn-sm text-secondary mt-2" style="font-size:0.5rem;" onclick="localStorage.removeItem('has_voted'); location.reload()">RESETUJ GLAS (ADMIN)</button></center>`;
    }
}

// 4. KVIZ
const quizData = [
    { q: "Ko vozi za Cadillac u 2026?", a: ["Perez & Bottas", "Sainz & Albon", "Gasly & Ocon"], correct: 0 },
    { q: "Gde je prešao Lewis Hamilton?", a: ["Red Bull", "Ferrari", "Mercedes"], correct: 1 },
    { q: "Koji mladi vozač je u Mercedesu 2026?", a: ["Hadjar", "Antonelli", "Lindblad"], correct: 1 },
   // --- LOKACIJE I STAZE (PREPRAVLJENO) ---
    { q: "Na kojoj stazi se vozi trka u Belgiji?", a: ["Zolder", "Spa-Francorchamps", "Nivelles"], correct: 1 },
    { q: "Koji grad je domaćin VN Brazila?", a: ["Rio de Janeiro", "Sao Paulo", "Brasilia"], correct: 1 },
    { q: "Koja staza ima krivinu pod nazivom 'L'Epingle' (Ukosnica)?", a: ["Montreal", "Monaco", "Suzuka"], correct: 0 },
    { q: "Gde se vozi trka u Teksasu (SAD)?", a: ["Miami", "Austin", "Las Vegas"], correct: 1 },
    { q: "Koji je nadimak staze u Monci?", a: ["The Temple of Speed", "The Green Hell", "The Magic Track"], correct: 0 },
    { q: "Koja staza ima najviše krugova u trci (78)?", a: ["Singapore", "Mexico City", "Monaco"], correct: 2 },
    { q: "Koji sektor staze u Bakuu je najuži (kod zamka)?", a: ["Sektor 1", "Sektor 2", "Sektor 3"], correct: 1 },
    { q: "Na kojoj stazi se vozi 'Night Race' u pustinji?", a: ["Bahrain", "Saudi Arabia", "Qatar"], correct: 0 },
    { q: "Koja staza je domaćin VN Japana?", a: ["Fuji", "Suzuka", "Okayama"], correct: 1 },
    { q: "U kojoj državi se nalazi staza 'Red Bull Ring'?", a: ["Nemačka", "Švajcarska", "Austrija"], correct: 2 },

    // --- VOZAČI I TRANSFERI (PREPRAVLJENO) ---
    { q: "U koji tim prelazi Lewis Hamilton 2025. godine?", a: ["Red Bull", "Ferrari", "McLaren"], correct: 1 },
    { q: "Koji vozač vozi pod brojem 4?", a: ["Lando Norris", "Charles Leclerc", "George Russell"], correct: 0 },
    { q: "Ko je timski kolega Maxu Verstappenu?", a: ["Sergio Perez", "Daniel Ricciardo", "Oscar Piastri"], correct: 0 },
    { q: "Iz koje zemlje dolazi Carlos Sainz?", a: ["Italija", "Portugal", "Španija"], correct: 2 },
    { q: "Ko je zamena za Hamiltona u Mercedesu od 2025?", a: ["Mick Schumacher", "Kimi Antonelli", "Valtteri Bottas"], correct: 1 },
    { q: "Koji vozač koristi nadimak 'Smooth Operator'?", a: ["Fernando Alonso", "Carlos Sainz", "Charles Leclerc"], correct: 1 },
    { q: "Gde vozi Alexander Albon?", a: ["Haas", "Alpine", "Williams"], correct: 2 },
    { q: "Koji vozač ima najviše trka bez pobede (do 2024)?", a: ["Nico Hulkenberg", "Kevin Magnussen", "Lance Stroll"], correct: 0 },
    { q: "Ko je jedini kineski vozač u istoriji F1?", a: ["Ma Qinghua", "Zhou Guanyu", "Rio Haryanto"], correct: 1 },
    { q: "Koji Japanac vozi za RB (nekadašnji AlphaTauri)?", a: ["Kamui Kobayashi", "Takuma Sato", "Yuki Tsunoda"], correct: 2 },

    // --- TEHNIKA I PRAVILA (PREPRAVLJENO) ---
    { q: "Šta znači 'Yellow Flag'?", a: ["Kraj trke", "Opasnost na stazi, uspori", "Zabranjeno preticanje do kraja"], correct: 1 },
    { q: "Čemu služi DRS?", a: ["Bolje kočenje", "Ušteda goriva", "Veća brzina na pravcu"], correct: 2 },
    { q: "Koji deo bolida štiti glavu vozača?", a: ["Halo", "HANS", "Aeroscreen"], correct: 0 },
    { q: "Koliko traje kazna 'Stop-and-Go'?", a: ["5 sekundi", "10 sekundi", "15 sekundi"], correct: 1 },
    { q: "Koje gume su najbolje za jaku kišu?", a: ["Intermediates", "Full Wets", "Slicks"], correct: 1 },
    { q: "Šta meri G-sila?", a: ["Pritisak na vozača pri skretanju", "Brzinu motora", "Pritisak u gumama"], correct: 0 },
    { q: "Koliko motora vozač sme da koristi po sezoni bez kazne (prosek)?", a: ["2", "4", "8"], correct: 1 },
    { q: "Šta je 'Paddock'?", a: ["Prva krivina", "Mesto za proglašenje pobednika", "Mesto gde su timovi i kamioni"], correct: 2 },
    { q: "Koju boju zastave dobija vozač koji je diskvalifikovan?", a: ["Crvenu", "Crnu", "Plavu"], correct: 1 },
    { q: "Šta je 'Undercut'?", a: ["Raniji odlazak u boks radi bržeg kruga", "Preticanje sa unutrašnje strane", "Sudaranje od pozadi"], correct: 0 },

    // --- TIMOVI (PREPRAVLJENO) ---
    { q: "Koji tim ima sedište u Maranellu?", a: ["AlphaTauri", "Ferrari", "Lamborghini"], correct: 1 },
    { q: "Koji tim je vlasništvo kompanije Red Bull?", a: ["Mercedes", "Aston Martin", "Red Bull Racing"], correct: 2 },
    { q: "Koja ekipa je nekada bila Renault?", a: ["Aston Martin", "Alpine", "Haas"], correct: 1 },
    { q: "Koji tim koristi motore marke Ferrari?", a: ["Haas", "McLaren", "Williams"], correct: 0 },
    { q: "Koji tim je osnovao Lawrence Stroll?", a: ["Aston Martin", "Force India", "Racing Point"], correct: 0 },
    { q: "Koja ekipa ima najviše titula konstruktora?", a: ["McLaren", "Williams", "Ferrari"], correct: 2 },
    { q: "Koji tim ulazi u F1 2026. godine?", a: ["Porsche", "Audi", "Andretti"], correct: 1 },
    { q: "Koje su boje tima McLaren?", a: ["Crvena", "Narandžasta", "Srebrna"], correct: 1 },
    { q: "Koji tim je osvojio prvu titulu 1950. godine?", a: ["Alfa Romeo", "Ferrari", "Maserati"], correct: 0 },
    { q: "Koji tim je poznat kao 'Silver Arrows'?", a: ["McLaren", "Audi", "Mercedes"], correct: 2 },

    // --- ISTORIJA (PREPRAVLJENO) ---
    { q: "Koliko titula ima Michael Schumacher?", a: ["5", "7", "8"], correct: 1 },
    { q: "Koji vozač je poginuo u Imoli 1994?", a: ["Ayrton Senna", "Gilles Villeneuve", "Ronnie Peterson"], correct: 0 },
    { q: "Ko je osvojio titulu 2016. i odmah se povukao?", a: ["Lewis Hamilton", "Nico Rosberg", "Sebastian Vettel"], correct: 1 },
    { q: "Koji vozač je osvojio titule sa 40+ godina?", a: ["Alain Prost", "Niki Lauda", "Juan Manuel Fangio"], correct: 2 },
    { q: "Ko je osvojio jedinu titulu za 1958. godinu?", a: ["Stirling Moss", "Mike Hawthorn", "Jack Brabham"], correct: 1 },
    { q: "Koji tim je dominirao 1988. godine (15 pobeda od 16 trka)?", a: ["McLaren", "Ferrari", "Williams"], correct: 0 },
    { q: "Ko je bio najveći rival Ayrtonu Senni?", a: ["Niki Lauda", "Alain Prost", "Nelson Piquet"], correct: 1 },
    { q: "Koji vozač je preživeo požar 1976. na Nurburgringu?", a: ["Niki Lauda", "James Hunt", "Jackie Stewart"], correct: 0 },
    { q: "Ko je osvojio prvu pobedu za Jordan tim 1998?", a: ["Michael Schumacher", "Jean Alesi", "Damon Hill"], correct: 2 },
    { q: "Koliko titula ima Sebastian Vettel?", a: ["3", "4", "5"], correct: 1 },

    // --- REKORDI (PREPRAVLJENO) ---
    { q: "Ko ima najviše pole pozicija u istoriji?", a: ["Michael Schumacher", "Lewis Hamilton", "Ayrton Senna"], correct: 1 },
    { q: "Koji vozač ima najviše podijuma?", a: ["Fernando Alonso", "Max Verstappen", "Lewis Hamilton"], correct: 2 },
    { q: "Ko je najmlađi šampion u istoriji F1?", a: ["Sebastian Vettel", "Lewis Hamilton", "Max Verstappen"], correct: 0 },
    { q: "Koji vozač ima najviše pobeda na trci u Monaku (6)?", a: ["Michael Schumacher", "Ayrton Senna", "Graham Hill"], correct: 1 },
    { q: "Ko je odvezao najbrži krug ikada (prosečna brzina)?", a: ["Juan Pablo Montoya (Monza)", "Lewis Hamilton (Monza)", "Max Verstappen (Spa)"], correct: 1 },
    { q: "Koji tim je dobio najviše trka zaredom?", a: ["Red Bull", "McLaren", "Mercedes"], correct: 0 },
    { q: "Ko drži rekord za najviše učešća na trkama?", a: ["Kimi Raikkonen", "Fernando Alonso", "Rubens Barrichello"], correct: 1 },
    { q: "Koji konstruktor ima najviše titula zaredom (8)?", a: ["Ferrari", "Mercedes", "Red Bull"], correct: 1 },
    { q: "Koji vozač je osvojio titulu sa najviše bodova razlike (2023)?", a: ["Max Verstappen", "Sebastian Vettel", "Lewis Hamilton"], correct: 0 },
    { q: "Ko je jedini vozač koji je pobedio na svojoj prvoj trci?", a: ["Lewis Hamilton", "Giancarlo Baghetti", "Jacques Villeneuve"], correct: 1 },

    // --- SEZONA 2026 SPECIJAL (PREPRAVLJENO) ---
    { q: "Koja je glavna promena na motorima 2026?", a: ["Ukidanje turba", "Povratak V10 motora", "Više električne snage"], correct: 2 },
    { q: "Koji američki brend ulazi u F1 kao partner Red Bulla 2026?", a: ["Ford", "Chevrolet", "Cadillac"], correct: 0 },
    { q: "Koja će biti težina bolida 2026 (prema planu)?", a: ["Lakši za 30kg", "Teži za 50kg", "Ista težina"], correct: 0 },
    { q: "Koji sistem menja DRS 2026 (aktivna aerodinamika)?", a: ["Manual Override", "X-Mode / Z-Mode", "Boost Button"], correct: 1 },
    { q: "Gde će se voziti VN Španije od 2026?", a: ["Barcelona", "Madrid", "Valencia"], correct: 1 },
    { q: "Koji tim postaje fabrički tim Honde 2026?", a: ["McLaren", "Aston Martin", "Williams"], correct: 1 },
    { q: "Koji procenat goriva će biti održiv 2026?", a: ["50%", "100%", "75%"], correct: 1 },
    { q: "Koja komponenta motora se briše 2026?", a: ["MGU-H", "MGU-K", "ES (Baterija)"], correct: 0 },
    { q: "Koliko će timova verovatno biti na gridu 2026?", a: ["11", "12", "10"], correct: 2 },
    { q: "Koji proizvođač ulazi sa sopstvenom šasijom i motorom 2026?", a: ["Andretti", "Audi", "Ford"], correct: 1 },

    // --- MEŠANO (PREPRAVLJENO) ---
    { q: "Ko je šef tima Mercedes?", a: ["Toto Wolff", "Christian Horner", "Fred Vasseur"], correct: 0 },
    { q: "Koju boju kacige nosi Lewis Hamilton najčešće u poslednje vreme?", a: ["Žutu", "Ljubičastu", "Belu"], correct: 1 },
    { q: "Kako se zove sin Michaela Schumachera koji je vozio u F1?", a: ["Ralf", "Mick", "David"], correct: 1 },
    { q: "Šta znači skraćenica 'DNF'?", a: ["Did Not Fasten", "Driver Not Found", "Did Not Finish"], correct: 2 },
    { q: "Koji broj je povučen iz upotrebe u čast Julesa Bianchija?", a: ["27", "17", "7"], correct: 1 },
    { q: "Koja je kazna za prebrzu vožnju u pit-lane-u?", a: ["Diskvalifikacija", "Gubitak poena", "Novčana ili vremenska"], correct: 2 },
    { q: "Koliko poena dobija pobednik trke?", a: ["25", "18", "15"], correct: 0 },
    { q: "Ko dobija 1 dodatni poen u trci?", a: ["Najbrži krug (u top 10)", "Pole pozicija", "Najviše preticanja"], correct: 0 },
    { q: "Šta je 'Safety Car'?", a: ["Bolid sa najboljim kočnicama", "Automobil koji usporava trku kod udesa", "Medicinski auto"], correct: 1 },
    { q: "Ko vozi Safety Car dugi niz godina?", a: ["Alan van der Merwe", "Bernd Mayländer", "Mick Schumacher"], correct: 1 },

    // --- VOZAČI I BROJEVI (PREPRAVLJENO) ---
    { q: "Koji broj na bolidu nosi George Russell?", a: ["44", "63", "23"], correct: 1 },
    { q: "Koji vozač nosi broj 11?", a: ["Fernando Alonso", "Sergio Perez", "Oscar Piastri"], correct: 1 },
    { q: "Koji broj koristi Pierre Gasly?", a: ["31", "22", "10"], correct: 2 },
    { q: "Koji vozač je koristio broj 7 pre odlaska u penziju?", a: ["Kimi Raikkonen", "Sebastian Vettel", "Jenson Button"], correct: 0 },
    { q: "Koji broj nosi Nico Hulkenberg?", a: ["14", "27", "20"], correct: 1 },
    { q: "Koji broj na bolidu ima Esteban Ocon?", a: ["31", "10", "5"], correct: 0 },
    { q: "Koji broj koristi Alexander Albon?", a: ["33", "2", "23"], correct: 2 },
    { q: "Koji broj nosi Yuki Tsunoda?", a: ["22", "11", "18"], correct: 0 },
    { q: "Koji broj na bolidu ima Lance Stroll?", a: ["14", "18", "5"], correct: 1 },
    { q: "Koji broj koristi Carlos Sainz?", a: ["5", "16", "55"], correct: 2 },

    // --- STAZA I OKRUŽENJE (PREPRAVLJENO) ---
    { q: "Gde se nalazi krivina 'Rascasse'?", a: ["Baku", "Monako", "Singapur"], correct: 1 },
    { q: "Gde se nalazi krivina 'Spoon'?", a: ["Suzuka", "Šangaj", "Silverston"], correct: 0 },
    { q: "Gde se nalazi krivina 'Copse'?", a: ["Monca", "Silverston", "Spa"], correct: 1 },
    { q: "Gde se nalazi krivina 'Tarzan'?", a: ["Spa", "Zandvoort", "Hungaroring"], correct: 1 },
    { q: "Gde se nalazi 'Wall of Champions'?", a: ["Baku", "Melburn", "Montreal"], correct: 2 },
    { q: "Gde se nalazi krivina '130 R'?", a: ["Suzuka", "Sepang", "Fuji"], correct: 0 },
    { q: "Gde se nalazi sektor 'Swimming Pool'?", a: ["Singapur", "Majami", "Monako"], correct: 2 },
    { q: "Gde se nalazi krivina 'La Source'?", a: ["Monako", "Spa-Francorchamps", "Pol Rikard"], correct: 1 },
    { q: "Gde se nalazi 'Steiner' krivina?", a: ["Hokenhajm", "Red Bull Ring", "Nirburgring"], correct: 1 },
    { q: "Gde se nalazi krivina 'Luffield'?", a: ["Donington", "Brends Heč", "Silverston"], correct: 2 },
    // --- MEŠANA POZICIJA TAČNIH ODGOVORA (0, 1, 2) ---
    { q: "Ko drži rekord za najbrži krug u istoriji Monce?", a: ["Lewis Hamilton", "Rubens Barrichello", "Kimi Raikkonen"], correct: 1 },
    { q: "Koji tim je koristio 'Pink' (roze) bolide 2020. godine?", a: ["Haas", "Racing Point", "Alpine"], correct: 1 },
    { q: "Ko je osvojio titulu 2005. i 2006. godine?", a: ["Michael Schumacher", "Kimi Raikkonen", "Fernando Alonso"], correct: 2 },
    { q: "Na kojoj stazi se vozi trka 'Grand Prix of Miami'?", a: ["Interlagos", "Hard Rock Stadium Circuit", "Circuit of the Americas"], correct: 1 },
    { q: "Koji vozač ima nadimak 'Checo'?", a: ["Carlos Sainz", "Sergio Perez", "Esteban Ocon"], correct: 1 },
    { q: "Koja je bila prva pobeda za tim Red Bull (Kina 2009)?", a: ["Mark Webber", "David Coulthard", "Sebastian Vettel"], correct: 2 },
    { q: "Koji tim koristi motore marke Renault pod imenom Alpine?", a: ["McLaren", "Alpine", "Williams"], correct: 1 },
    { q: "Šta znači skraćenica DRS?", a: ["Drag Reduction System", "Direct Racing System", "Drive Recovery Speed"], correct: 0 },
    { q: "Ko je šef tima Ferrari od 2023. godine?", a: ["Mattia Binotto", "Frederic Vasseur", "Toto Wolff"], correct: 1 },
    { q: "Koji vozač je osvojio najviše trka u jednoj sezoni (19 pobeda)?", a: ["Max Verstappen", "Sebastian Vettel", "Michael Schumacher"], correct: 0 },

    // --- ISTORIJA I REKORDI ---
    { q: "Koji vozač je poginuo u udesu 1994. u Imoli?", a: ["Roland Ratzenberger", "Ayrton Senna", "Obojica"], correct: 2 },
    { q: "Ko je osvojio titulu 2008. u poslednjoj krivini poslednjeg kruga?", a: ["Felipe Massa", "Lewis Hamilton", "Kimi Raikkonen"], correct: 1 },
    { q: "Koji tim je osvojio titulu 2009. u svojoj jedinoj sezoni?", a: ["Brawn GP", "Toyota", "BMW Sauber"], correct: 0 },
    { q: "Ko je jedini vozač koji je postao šampion sa tri različita tima?", a: ["Juan Manuel Fangio", "Alain Prost", "Niki Lauda"], correct: 0 },
    { q: "Koja država je bila domaćin prve trke pod reflektorima?", a: ["Bahrein", "Singapur", "Abu Dabi"], correct: 1 },
    { q: "Koji vozač je pobedio na VN Italije 2020. vozeći za AlphaTauri?", a: ["Pierre Gasly", "Daniil Kvyat", "Carlos Sainz"], correct: 0 },
    { q: "Ko je osvojio prvu titulu za McLaren (1974)?", a: ["James Hunt", "Emerson Fittipaldi", "Niki Lauda"], correct: 1 },
    { q: "Koji vozač drži rekord za najviše uzastopnih titula (5)?", a: ["Lewis Hamilton", "Max Verstappen", "Michael Schumacher"], correct: 2 },
    { q: "Koja legendarna krivina u Monaku prolazi pored hotela?", a: ["Sainte-Devote", "Grand Hotel Hairpin", "Tabac"], correct: 1 },
    { q: "Koji vozač je vozio pod brojem 44?", a: ["George Russell", "Lewis Hamilton", "Lando Norris"], correct: 1 },

    // --- TEHNIKA I VOZILA ---
    { q: "Koliko brzina ima F1 menjač?", a: ["6", "7", "8"], correct: 2 },
    { q: "Od čega su napravljene kočnice na F1 bolidu?", a: ["Čelika", "Keramike", "Karbon-karbona"], correct: 2 },
    { q: "Koju boju imaju gume za 'Hard' komponentu?", a: ["Crvenu", "Belu", "Žutu"], correct: 1 },
    { q: "Koju boju imaju gume za 'Soft' komponentu?", a: ["Crvenu", "Žutu", "Belu"], correct: 0 },
    { q: "Koliko teži minimalno F1 bolid bez goriva?", a: ["798 kg", "750 kg", "850 kg"], correct: 0 },
    { q: "Koji sistem služi za hlađenje vozača i elektronike?", a: ["S-Duct", "Sidepods", "DRS"], correct: 1 },
    { q: "Čemu služi Halo sistem?", a: ["Aerodinamici", "Zaštiti glave vozača", "Boljem hlađenju"], correct: 1 },
    { q: "Šta znači 'Purple Sector' (Ljubičasti sektor)?", a: ["Najbrži u toj sesiji", "Lični rekord vozača", "Problem na stazi"], correct: 0 },
    { q: "Koliki je limit brzine u Pit Lane-u na većini staza?", a: ["60 km/h", "80 km/h", "100 km/h"], correct: 1 },
    { q: "Koliko goriva sme da se potroši po trci?", a: ["100 kg", "110 kg", "120 kg"], correct: 1 },

    // --- VOZAČI IZ 2026. ERA ---
    { q: "Koji tim će Audi zvanično preuzeti 2026. godine?", a: ["Williams", "Sauber", "Haas"], correct: 1 },
    { q: "Koja kompanija ulazi kao partner Red Bulla za motore 2026?", a: ["Honda", "Ford", "Porsche"], correct: 1 },
    { q: "Koja je velika tehnička promena za 2026?", a: ["Ukidanje hibrida", "50% električna snaga", "Povratak na V10"], correct: 1 },
    { q: "Gde će se voziti nova ulična trka u Španiji od 2026?", a: ["Madrid", "Barselona", "Sevilja"], correct: 0 },
    { q: "Koji tim postaje fabrički tim Honde 2026?", a: ["McLaren", "Aston Martin", "Williams"], correct: 1 },
    { q: "Koji vozač prelazi u Ferrari 2025. godine?", a: ["Lewis Hamilton", "Lando Norris", "Max Verstappen"], correct: 0 },
    { q: "Ko menja Hamiltona u Mercedesu?", a: ["Andrea Kimi Antonelli", "Mick Schumacher", "Esteban Ocon"], correct: 0 },
    { q: "Gde Carlos Sainz nastavlja karijeru od 2025?", a: ["Audi", "Williams", "Alpine"], correct: 1 },
    { q: "Koji brend satova je glavni sponzor F1 (Rolex)?", a: ["Rolex", "Tag Heuer", "Hublot"], correct: 0 },
    { q: "Ko je trenutni šef Red Bull tima (2026)?", a: ["Christian Horner", "Zak Brown", "Adrian Newey"], correct: 0 },

    // --- ZANIMLJIVOSTI O STAZAMA ---
    { q: "Koja staza ima najduži pravac u kalendaru?", a: ["Monza", "Baku", "Las Vegas"], correct: 1 },
    { q: "Kako se zove prva krivina u Austriji?", a: ["Niki Lauda", "Remus", "Rindt"], correct: 0 },
    { q: "Na kojoj stazi se vozi trka kroz tunel?", a: ["Singapur", "Monako", "Abu Dabi"], correct: 1 },
    { q: "Koja staza je u obliku broja 8?", a: ["Suzuka", "Spa", "Interlagos"], correct: 0 },
    { q: "Gde se nalazi čuvena krivina 'Eau Rouge'?", a: ["Holandija", "Francuska", "Belgija"], correct: 2 },
    { q: "Koji grad u Australiji je domaćin trke?", a: ["Sidnej", "Melburn", "Adelajd"], correct: 1 },
    { q: "Koja staza ima najviše krivina?", a: ["Singapur", "Džeda", "Baku"], correct: 1 },
    { q: "Gde se nalazi 'Wall of Champions'?", a: ["Montreal", "Baku", "Monako"], correct: 0 },
    { q: "Koji je nadimak za stazu Nurburgring?", a: ["Zeleni pakao", "Hram brzine", "Planina"], correct: 0 },
    { q: "Na kojoj stazi se vozi trka u Meksiku?", a: ["Autodromo Hermanos Rodriguez", "Interlagos", "Circuit of the Americas"], correct: 0 },

    // --- JOŠ VOZAČA ---
    { q: "Iz koje zemlje dolazi Oscar Piastri?", a: ["Novi Zeland", "Australija", "Velika Britanija"], correct: 1 },
    { q: "Koji broj koristi Charles Leclerc?", a: ["16", "55", "4"], correct: 0 },
    { q: "Ko je timski kolega Georgeu Russellu?", a: ["Lewis Hamilton", "Kimi Antonelli", "Oba odgovora su tačna (različite godine)"], correct: 2 },
    { q: "Koji vozač ima najviše trka u istoriji?", a: ["Kimi Raikkonen", "Fernando Alonso", "Michael Schumacher"], correct: 1 },
    { q: "Odakle dolazi vozač Yuki Tsunoda?", a: ["Kina", "Južna Koreja", "Japan"], correct: 2 },
    { q: "Koji vozač koristi nadimak 'The Honey Badger'?", a: ["Lando Norris", "Daniel Ricciardo", "Valtteri Bottas"], correct: 1 },
    { q: "Ko je otac Maxa Verstappena?", a: ["Jos Verstappen", "Raymond Vermeulen", "Michael Schumacher"], correct: 0 },
    { q: "Koji vozač je osvojio jedinu titulu za Finsku u 21. veku?", a: ["Mika Hakkinen", "Kimi Raikkonen", "Valtteri Bottas"], correct: 1 },
    { q: "Koji broj nosi Lando Norris?", a: ["4", "81", "23"], correct: 0 },
    { q: "Ko je bio timski kolega Michaelu Schumacheru u Ferrariju?", a: ["Rubens Barrichello", "Eddie Irvine", "Obojica"], correct: 2 },

    // --- PRAVILA I KAZNE ---
    { q: "Šta znači 'Blue Flag' (Plava zastava)?", a: ["Opasnost na stazi", "Propusti brži bolid", "Kraj trke"], correct: 1 },
    { q: "Šta znači 'Black Flag' (Crna zastava)?", a: ["Diskvalifikacija", "Kvar na bolidu", "Uđi u boks"], correct: 0 },
    { q: "Koliko poena dobija trećeplasirani vozač?", a: ["12", "15", "18"], correct: 1 },
    { q: "Ko dobija 1 poen za najbrži krug?", a: ["Svako ko ga odveze", "Samo vozač u Top 10", "Samo pobednik"], correct: 1 },
    { q: "Šta je 'Parc Ferme'?", a: ["Pravilo o zabrani rada na bolidu", "Brza krivina", "Sistem za start"], correct: 0 },
    { q: "Koliko traje 'Sprint' trka (udaljenost)?", a: ["100 km", "200 km", "300 km"], correct: 0 },
    { q: "Koliko poena nosi pobeda u Sprint trci?", a: ["25", "12", "8"], correct: 2 },
    { q: "Koji sistem služi za zaštitu vrata vozača?", a: ["HANS", "HALO", "KERS"], correct: 0 },
    { q: "Kada je dozvoljeno koristiti DRS?", a: ["Kad god hoćeš", "Kada si unutar 1s iza drugog bolida", "Samo u prvom krugu"], correct: 1 },
    { q: "Šta se dešava ako vozač tri puta prekrši 'Track Limits'?", a: ["Dobija crnu zastavu", "Dobija crno-belu opomenu", "Dobija 5s kazne"], correct: 1 },

    // --- MEŠANO ---
    { q: "Koji tim je nekada bio poznat kao Minardi?", a: ["RB (AlphaTauri)", "Haas", "Williams"], correct: 0 },
    { q: "Koja je tradicionalna boja tima Mercedes?", a: ["Crna", "Srebrna", "Bela"], correct: 1 },
    { q: "Koji vozač ima sopstvenu karting stazu u Španiji?", a: ["Carlos Sainz", "Fernando Alonso", "Luis Perez"], correct: 1 },
    { q: "Koja trka se vozi oko fontana i kockarnica?", a: ["Monako", "Las Vegas", "Majami"], correct: 1 },
    { q: "Koji tim je osnovao Bruce McLaren?", a: ["McLaren", "Williams", "Lotus"], correct: 0 },
    { q: "Koji vozač je bio šampion i u F1 i u Indy500 i Le Mans-u?", a: ["Fernando Alonso", "Graham Hill", "Juan Pablo Montoya"], correct: 1 },
    { q: "Koja kompanija pravi gume za sve F1 timove?", a: ["Michelin", "Bridgestone", "Pirelli"], correct: 2 },
    { q: "Koliko titula ima Sebastian Vettel?", a: ["3", "4", "5"], correct: 1 },
    { q: "Gde se nalazi staza 'Zandvoort'?", a: ["Belgija", "Holandija", "Nemačka"], correct: 1 },
    { q: "Ko je osvojio prvu titulu za Red Bull?", a: ["Mark Webber", "Sebastian Vettel", "Max Verstappen"], correct: 1 },

    // --- ZAVRŠNIH 20 ---
    { q: "Koji vozač koristi broj 14?", a: ["Fernando Alonso", "Lance Stroll", "Nico Hulkenberg"], correct: 0 },
    { q: "Gde je sedište tima McLaren?", a: ["Woking", "Brackley", "Milton Keynes"], correct: 0 },
    { q: "Koja pesma je postala nezvanična himna Maxa Verstappena?", a: ["The Chain", "Super Max", "Pit Stop"], correct: 1 },
    { q: "Ko je šef tima Williams?", a: ["James Vowles", "Toto Wolff", "Christian Horner"], correct: 0 },
    { q: "Koliko titula konstruktora ima tim Ferrari?", a: ["16", "15", "14"], correct: 0 },
    { q: "Koji vozač je bio poznat kao 'Kišni čovek' (Rain Man)?", a: ["Michael Schumacher", "Ayrton Senna", "Mika Hakkinen"], correct: 1 },
    { q: "Koji broj na bolidu nosi Sergio Perez?", a: ["11", "22", "33"], correct: 0 },
    { q: "Gde se nalazi staza 'Hungaroring'?", a: ["Budimpešta", "Beč", "Prag"], correct: 0 },
    { q: "Koja je kazna za prebrzu vožnju u boksu?", a: ["Novčana ili vremenska", "Gubitak poena", "Diskvalifikacija"], correct: 0 },
    { q: "Koji vozač je osvojio titulu 1996. godine?", a: ["Damon Hill", "Jacques Villeneuve", "Michael Schumacher"], correct: 0 },
    { q: "Ko je jedini vozač koji je osvojio titulu posthumno?", a: ["Jochen Rindt", "Ayrton Senna", "Gilles Villeneuve"], correct: 0 },
    { q: "Gde se vozi 'Circuit of the Americas'?", a: ["Majami", "Ostin", "Las Vegas"], correct: 1 },
    { q: "Koji tim koristi nadimak 'The Silver Arrows'?", a: ["Mercedes", "McLaren", "Williams"], correct: 0 },
    { q: "Koji vozač je imao nadimak 'Iceman'?", a: ["Kimi Raikkonen", "Valtteri Bottas", "Mika Hakkinen"], correct: 0 },
    { q: "Gde se nalazi krivina 'Parabolica'?", a: ["Monca", "Spa", "Silverston"], correct: 0 },
    { q: "Koliko krugova se vozi na trci u Monaku?", a: ["78", "53", "44"], correct: 0 },
    { q: "Šta znači skraćenica FIA?", a: ["Federation Internationale de l'Automobile", "Formula International Association", "Fast International Auto"], correct: 0 },
    { q: "Ko je osvojio titulu 2007. godine?", a: ["Lewis Hamilton", "Fernando Alonso", "Kimi Raikkonen"], correct: 2 },
    { q: "Koji je najbrži pit-stop u istoriji (1.80s)?", a: ["Red Bull", "McLaren", "Ferrari"], correct: 1 },
    { q: "Ko je trenutni predsednik FIA-e (2026)?", a: ["Mohammed Ben Sulayem", "Jean Todt", "Bernie Ecclestone"], correct: 0 }
];

function loadQuiz() {
    const qText = document.getElementById('quiz-question');
    const qAns = document.getElementById('quiz-answers');
    if(!qText || !qAns) return;
    const randomQ = quizData[Math.floor(Math.random() * quizData.length)];
    qText.innerText = randomQ.q;
    qAns.innerHTML = randomQ.a.map((ans, i) => `<button class="btn btn-outline-secondary btn-sm w-100 mb-2 py-2" style="font-size: 0.75rem;" onclick="checkQuiz(${i}, ${randomQ.correct})">${ans}</button>`).join('');
}

function checkQuiz(selected, correct) {
    if(selected === correct) alert("TAČNO! 🏆");
    else alert("POGREŠNO! 🏎️");
}

document.addEventListener('DOMContentLoaded', () => {
    loadStandings();
    initPoll();
    loadQuiz();
    if(localStorage.getItem('has_voted')) showResults();
});