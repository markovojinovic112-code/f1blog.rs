// Funkcija za promenu boje koja se poziva na klik (npr. u Paddocku)
function changeTheme(color) {
    if (!color) return;
    document.documentElement.style.setProperty('--f1-main', color);
    localStorage.setItem('f1_final_theme', color); // Jedinstveni ključ
}

// Funkcija koja odmah primenjuje boju čim se skripta učita
(function applySavedTheme() {
    // Proverava sve moguće nazive koje si koristio ranije
    const savedColor = localStorage.getItem('f1_final_theme') || 
                       localStorage.getItem('f1_paddock_color') || 
                       localStorage.getItem('user_f1_theme') ||
                       localStorage.getItem('f1_selected_color');

    if (savedColor) {
        document.documentElement.style.setProperty('--f1-main', savedColor);
        // Automatski čuva pod novim imenom da bi se sve uskladilo
        localStorage.setItem('f1_final_theme', savedColor);
    }
})();

// Za svaki slučaj, provera i kada se stranica skroz učita
document.addEventListener('DOMContentLoaded', () => {
    const savedColor = localStorage.getItem('f1_final_theme');
    if (savedColor) {
        document.documentElement.style.setProperty('--f1-main', savedColor);
    }
});