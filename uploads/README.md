Descrizione del progetto
TaskManager API è un backend Node.js + Express + MongoDB che fornisce registrazione e login con JWT, gestione CRUD dei task per utente, upload di immagini per ogni task, validazione dei dati con Joi, logging e middleware di sicurezza per un utilizzo in sviluppo e produzione.
Librerie principali usate
• 	express — framework web
• 	mongoose — ODM per MongoDB
• 	bcryptjs — hashing password
• 	jsonwebtoken — autenticazione JWT
• 	joi — validazione input
• 	multer — upload file multipart/form-data
• 	dotenv — gestione variabili d’ambiente
• 	helmet — header di sicurezza
• 	express-rate-limit — rate limiting per endpoint    sensibili
• 	morgan — logging richieste
• 	cors — controllo accesso cross-origin
Istruzioni per avviare il progetto
1. 	Clona il repository e spostati nella cartella del progetto
git clone <repo-url>
cd <repo-folder>
2. 	Installa le dipendenze
npm install
3. 	Crea il file .env a partire da .env.example e imposta le variabili richieste
• 	MONGO_URI
• 	JWT_SECRET
• 	PORT (opzionale, default 4000)
• 	CLIENT_ORIGIN (es. http://localhost:3000)
• 	NODE_ENV
4. 	Crea la cartella uploads e placeholder per mantenere la cartella nel repo (sviluppo)
mkdir -p uploads
echo "" > uploads/.gitkeep
echo "<!doctype html><title>Uploads</title>" > uploads/index.html
5. 	Avvio in sviluppo con nodemon (consigliato)
npm run dev
6. 	Avvio in produzione
npm start
7. 	Endpoint di verifica
GET /api/health
Script suggeriti per package.json
• 	"start": "node src/server.js"
• 	"dev": "nodemon --watch src --exec "node -r dotenv/config src/server.js""
Note rapide
• 	Per produzione usare storage esterno per gli upload (S3 o equivalente).
• 	Non committare .env e i file della cartella uploads; aggiungere nel .gitignore.
