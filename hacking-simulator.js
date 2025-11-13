// hacking-simulator.js
class HackingSimulator {
    constructor() {
        this.level = 1;
        this.score = 0;
        this.missionsCompleted = 0;
        this.startTime = new Date();
        this.isMissionActive = false;
        this.currentMission = null;
        
        this.init();
    }

    init() {
        this.updateStats();
        this.startTimer();
        this.setupCommandInput();
    }

    setupCommandInput() {
        const commandInput = document.getElementById('commandInput');
        commandInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.processCommand(commandInput.value);
                commandInput.value = '';
            }
        });
    }

    processCommand(command) {
        this.addOutput(`<span class="prompt">root@alias-tech:~#</span> <span class="command">${command}</span>`);
        
        const cmd = command.toLowerCase().trim();
        
        if (cmd === 'help') {
            this.showHelp();
        } else if (cmd === 'clear') {
            this.clearTerminal();
        } else if (cmd === 'status') {
            this.showStatus();
        } else if (cmd.startsWith('scan')) {
            this.startMission(1);
        } else if (cmd.startsWith('password')) {
            this.startMission(2);
        } else if (cmd.startsWith('vuln')) {
            this.startMission(3);
        } else if (cmd.startsWith('social')) {
            this.startMission(4);
        } else {
            this.addOutput(`<span class="error">Commande non reconnue: ${command}</span>`);
            this.addOutput(`Tapez 'help' pour voir les commandes disponibles`);
        }
    }

    showHelp() {
        this.addOutput('<span class="info">Commandes disponibles:</span>');
        this.addOutput('help - Afficher cette aide');
        this.addOutput('clear - Effacer le terminal');
        this.addOutput('status - Afficher le statut');
        this.addOutput('scan - Démarrer le scan réseau');
        this.addOutput('password - Tester les mots de passe');
        this.addOutput('vuln - Analyser les vulnérabilités');
        this.addOutput('social - Social engineering');
    }

    showStatus() {
        this.addOutput('<span class="info">Statut du système:</span>');
        this.addOutput(`Niveau: ${this.level}`);
        this.addOutput(`Score: ${this.score}`);
        this.addOutput(`Missions complétées: ${this.missionsCompleted}/4`);
    }

    addOutput(content) {
        const output = document.getElementById('output');
        const newLine = document.createElement('div');
        newLine.className = 'output-line';
        newLine.innerHTML = content;
        output.appendChild(newLine);
        output.scrollTop = output.scrollHeight;
    }

    clearTerminal() {
        const output = document.getElementById('output');
        output.innerHTML = '';
        this.addOutput('<span class="success">Terminal effacé</span>');
    }

    startMission(missionId) {
        if (this.isMissionActive) {
            this.addOutput('<span class="error">Mission déjà en cours</span>');
            return;
        }

        this.isMissionActive = true;
        this.currentMission = missionId;

        switch(missionId) {
            case 1:
                this.missionScanReseau();
                break;
            case 2:
                this.missionTestMDP();
                break;
            case 3:
                this.missionAnalyseVuln();
                break;
            case 4:
                this.missionSocialEngineering();
                break;
        }
    }

    missionScanReseau() {
        this.addOutput('<span class="info">🚀 Lancement du scan réseau...</span>');
        
        setTimeout(() => {
            this.addOutput('Scan des ports en cours...');
            this.showProgressBar('Scan des ports', 3000);
        }, 1000);

        setTimeout(() => {
            this.addOutput('<span class="success">✅ Port 22 (SSH) trouvé - Sécurité faible</span>');
            this.addOutput('<span class="success">✅ Port 80 (HTTP) trouvé - Serveur web détecté</span>');
            this.addOutput('<span class="success">✅ Port 443 (HTTPS) trouvé - Certificat valide</span>');
        }, 2000);

        setTimeout(() => {
            this.addOutput('<span class="warning">⚠️  Détection de services vulnérables</span>');
            this.showProgressBar('Analyse des services', 2000);
        }, 4000);

        setTimeout(() => {
            this.addOutput('<span class="success">🎯 Scan terminé avec succès!</span>');
            this.addOutput('<span class="info">Rapport généré: 3 vulnérabilités trouvées</span>');
            this.completeMission(25);
        }, 6000);
    }

    missionTestMDP() {
        this.addOutput('<span class="info">🔑 Test de force des mots de passe...</span>');
        
        const passwords = ['123456', 'password', 'admin', 'azerty', 'qwerty'];
        let attempts = 0;

        const tryPassword = () => {
            if (attempts >= passwords.length) {
                this.addOutput('<span class="error">❌ Aucun mot de passe faible trouvé</span>');
                this.completeMission(15);
                return;
            }

            this.addOutput(`Test: ${passwords[attempts]}...`);
            this.showProgressBar('Test en cours', 1000);

            setTimeout(() => {
                if (Math.random() > 0.7) {
                    this.addOutput(`<span class="success">✅ Succès! Mot de passe trouvé: ${passwords[attempts]}</span>`);
                    this.completeMission(30);
                } else {
                    attempts++;
                    if (attempts < passwords.length) {
                        tryPassword();
                    } else {
                        this.addOutput('<span class="error">❌ Aucun mot de passe faible trouvé</span>');
                        this.completeMission(10);
                    }
                }
            }, 1500);
        };

        tryPassword();
    }

    missionAnalyseVuln() {
        this.addOutput('<span class="info">🛡️ Analyse des vulnérabilités...</span>');
        
        const vulnerabilities = [
            'XSS Cross-site Scripting',
            'Injection SQL',
            'CSRF Cross-site Request Forgery',
            'Authentification faible'
        ];

        vulnerabilities.forEach((vuln, index) => {
            setTimeout(() => {
                this.addOutput(`Analyse: ${vuln}...`);
                this.showProgressBar('Scan de vulnérabilité', 1500);
                
                setTimeout(() => {
                    if (Math.random() > 0.3) {
                        this.addOutput(`<span class="warning">⚠️  Vulnérabilité trouvée: ${vuln}</span>`);
                    } else {
                        this.addOutput(`<span class="success">✅ ${vuln} - Sécurisé</span>`);
                    }
                }, 1600);
            }, index * 2000);
        });

        setTimeout(() => {
            this.addOutput('<span class="success">🎯 Analyse terminée!</span>');
            this.completeMission(35);
        }, 9000);
    }

    missionSocialEngineering() {
        this.addOutput('<span class="info">👤 Simulation Social Engineering...</span>');
        
        setTimeout(() => {
            this.addOutput('Création de profil fictif...');
            this.showProgressBar('Préparation', 2000);
        }, 1000);

        setTimeout(() => {
            this.addOutput('Envoi d\'email de phishing...');
            this.showProgressBar('Envoi en cours', 3000);
        }, 3500);

        setTimeout(() => {
            if (Math.random() > 0.5) {
                this.addOutput('<span class="success">✅ Cible a cliqué sur le lien!</span>');
                this.addOutput('<span class="warning">Données récupérées avec succès</span>');
                this.completeMission(40);
            } else {
                this.addOutput('<span class="error">❌ Cible a détecté la tentative</span>');
                this.addOutput('<span class="info">Amélioration des techniques nécessaire</span>');
                this.completeMission(20);
            }
        }, 7000);
    }

    showProgressBar(label, duration) {
        const progressBar = document.createElement('div');
        progressBar.className = 'output-line';
        progressBar.innerHTML = `
            <div>${label}</div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: 0%"></div>
            </div>
        `;
        
        document.getElementById('output').appendChild(progressBar);
        
        setTimeout(() => {
            const fill = progressBar.querySelector('.progress-fill');
            fill.style.width = '100%';
        }, 100);

        setTimeout(() => {
            progressBar.remove();
        }, duration);
    }

    completeMission(points) {
        this.score += points;
        this.missionsCompleted++;
        
        if (this.missionsCompleted % 2 === 0) {
            this.level++;
        }
        
        this.updateStats();
        this.isMissionActive = false;
        this.currentMission = null;
        
        this.addOutput(`<span class="success">🏆 Mission terminée! +${points} points</span>`);
        
        if (this.missionsCompleted === 4) {
            setTimeout(() => {
                this.addOutput('<span class="info">🎉 FÉLICITATIONS! Toutes les missions terminées!</span>');
                this.addOutput('<span class="info">Vous êtes maintenant un expert en sécurité!</span>');
            }, 1000);
        }
    }

    updateStats() {
        document.getElementById('level').textContent = this.level;
        document.getElementById('score').textContent = this.score;
        document.getElementById('missions').textContent = `${this.missionsCompleted}/4`;
    }

    startTimer() {
        setInterval(() => {
            const now = new Date();
            const diff = Math.floor((now - this.startTime) / 1000);
            const minutes = Math.floor(diff / 60);
            const seconds = diff % 60;
            document.getElementById('time').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }
}

// Fonctions globales pour les boutons
let simulator;

function startMission(missionId) {
    if (!simulator) {
        simulator = new HackingSimulator();
    }
    simulator.startMission(missionId);
}

function resetGame() {
    if (confirm('Voulez-vous vraiment redémarrer le jeu?')) {
        document.getElementById('output').innerHTML = `
            <div class="command-line">
                <span class="prompt">root@alias-tech:~#</span>
                <span class="command">reset_system.sh</span>
            </div>
            <div class="output-line">Redémarrage du système...</div>
            <div class="output-line success">✅ Système réinitialisé</div>
            <div class="output-line"><br></div>
        `;
        simulator = new HackingSimulator();
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    simulator = new HackingSimulator();
});