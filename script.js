/// Astuces pour la fonctionnalité d'astuce aléatoire
const astuces = [
    "Utilise les opérateurs Google (site:, filetype:, intitle:) pour des recherches ciblées.",
    "Teste HaveIBeenPwned pour voir si ton e‑mail est compromis.",
    "Active la double authentification (2FA) sur tes comptes importants.",
    "Pour rechercher dans un site : site:exemple.com \"terme\"",
    "Sauvegarde tes fichiers importants sur le cloud et localement.",
    "Garde ton système et ton antivirus à jour pour éviter les failles.",
    "Utilise un gestionnaire de mots de passe pour des identifiants uniques et forts.",
    "Méfie-toi des emails suspects demandant des informations personnelles.",
    "Vérifie toujours l'URL des sites avant de saisir tes identifiants.",
    "Utilise un VPN sur les réseaux Wi-Fi publics pour plus de sécurité."
];

// Fonction pour l'astuce aléatoire
document.addEventListener('DOMContentLoaded', function() {
    const randomTipBtn = document.getElementById('random-tip-btn');
    const dailyTipText = document.getElementById('daily-tip-text');
    
    if (randomTipBtn && dailyTipText) {
        randomTipBtn.addEventListener('click', function() {
            const randomIndex = Math.floor(Math.random() * astuces.length);
            dailyTipText.textContent = astuces[randomIndex];
            
            // Animation simple
            dailyTipText.style.opacity = '0';
            setTimeout(() => {
                dailyTipText.style.opacity = '1';
            }, 300);
        });
    }

    // Fonction de recherche
    const searchInput = document.getElementById('search-input');
    const articlesList = document.getElementById('articles-list');
    
    if (searchInput && articlesList) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const articles = articlesList.querySelectorAll('.article-card');
            
            articles.forEach(article => {
                const text = article.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    article.style.display = 'block';
                } else {
                    article.style.display = 'none';
                }
            });
        });
    }

    // Fonction wake servers (simulation)
    const wakeServersBtn = document.getElementById('wake-servers');
    
    if (wakeServersBtn) {
        wakeServersBtn.addEventListener('click', function() {
            this.textContent = 'Waking up...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'Servers are awake!';
                this.style.backgroundColor = '#10b981';
            }, 2000);
        });
    }

    // Animation au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observer les éléments à animer
    const elementsToAnimate = document.querySelectorAll('.article-card, .sidebar-card, .sidebar-widget');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});