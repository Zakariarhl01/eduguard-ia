🎓 EduGuard AI - Ton Assistant d'Étude Intelligent
EduGuard AI est une application mobile conçue pour aider les étudiants à rester concentrés et à synthétiser leurs cours. Grâce à l'IA, elle transforme vos enregistrements audio et vos documents PDF en résumés structurés et en fiches de révision (Concepts Clés).

Fonctionnalité Phare : Le Gatekeeper. Un module qui bloque l'accès aux réseaux sociaux tant que l'utilisateur n'a pas répondu correctement à un quiz sur ses derniers cours.

🚀 Fonctionnalités
🎙️ Enregistrement Live : Capturez vos cours en temps réel.

📄 Import Multi-sources : Analysez vos fichiers PDF ou enregistrements audio existants.

🧠 Synthèse IA : Génération automatique de résumés et de définitions pour chaque cours.

🔒 Mode Focus (Gatekeeper) : Système anti-procrastination par quiz interactif.

📊 Suivi de Progression : Statistiques d'apprentissage sur votre profil.

🛠 Installation & Lancement
Pour tester l'application localement, suivez ces étapes :

1. Prérequis
Avoir Node.js installé.

Avoir Expo Go installé sur votre téléphone (iOS ou Android).

2. Installation
Clonez le dépôt et installez les dépendances :

Bash
git clone https://github.com/votre-utilisateur/eduguard-ai.git
cd eduguard-ai
npm install
3. Démarrage
Lancez le serveur de développement Expo :

Bash
npx expo start
Sur Mobile : Scannez le QR Code affiché dans le terminal avec l'application Expo Go.

Sur Simulateur : Appuyez sur i pour iOS ou a pour Android.

📂 Structure du Projet (Expo Router)
L'architecture utilise le dossier app/ pour le routage automatique :

app/login.tsx : Écran d'authentification (Simulation).

app/index.tsx : Accueil & Capture (Audio/PDF).

app/library.tsx : Liste des cours et bouton "+ Nouveau".

app/course/[id].tsx : Page dynamique affichant le contenu généré par l'IA.

app/profile.tsx : Profil utilisateur et statistiques.

app/gatekeeper.tsx : Module de verrouillage "Focus".

🔑 Identifiants de Test
Pour la démo, utilisez n'importe quel email, ou :

Email : test@edu.fr

Mot de passe : 1234

🤝 Contributeurs
RAHAL Zakaria

📝 Note pour l'équipe
Pour ajouter une nouvelle page, créez simplement un fichier .tsx dans le dossier /app. La navigation se mettra à jour automatiquement grâce à Expo Router. N'oubliez pas de mettre à jour le _layout.tsx si vous voulez personnaliser l'en-tête (Header).