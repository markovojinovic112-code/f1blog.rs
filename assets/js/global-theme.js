// 1. Glavna funkcija za promenu boje (poziva se na klik u Paddocku)
function changeTheme(color) {
    if (!color) return;
    document.documentElement.style.setProperty('--f1-main', color);
    localStorage.setItem('f1_final_theme', color);
    console.log("Tema sačuvana: " + color);
}

// 2. "Čistač" koji se pokreće ODMAH čim se skripta učita
(function applySavedTheme() {
    // Proveravamo sve tvoje stare ključeve da ne izgubimo boju koju si već podesio
    const savedColor = localStorage.getItem('f1_final_theme') || 
                       localStorage.getItem('f1_paddock_color') || 
                       localStorage.getItem('user_f1_theme') ||
                       localStorage.getItem('f1_selected_color') ||
                       localStorage.getItem('f1_global_theme');

    if (savedColor) {
        // Postavi boju na stranicu
        document.documentElement.style.setProperty('--f1-main', savedColor);
        
        // Zapiši je pod JEDNIM jedinim imenom da ne bude više zabune
        localStorage.setItem('f1_final_theme', savedColor);
        
        // OBRIŠI stare ključeve iz memorije da ne prave đubre
        const stariKljucevi = ['f1_paddock_color', 'user_f1_theme', 'f1_selected_color', 'f1_global_theme', 'f1_theme_color'];
        stariKljucevi.forEach(k => localStorage.removeItem(k));
    }
})();