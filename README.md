# 🤖 Local AI Chatbot — Powered by Ollama

A ChatGPT-like chatbot that runs **100% locally** on your machine. No cloud, no API keys, no data leaving your computer.

Built by **Abdessamad Bouabbadi** — software developer and student at [1337 School](https://1337.ma) in Khouribga, Morocco.

---

## ✨ Features

- 💬 Real-time streaming responses (like ChatGPT)
- 🌙 Clean dark UI
- 🗂️ Chat history in the sidebar
- 📱 Mobile responsive
- 🔒 100% private — runs locally
- 🌍 Supports multiple languages including Arabic

---

## 🛠️ Tech Stack

| Layer     | Technology          |
|-----------|---------------------|
| Frontend  | HTML, CSS, JavaScript (vanilla) |
| AI Model  | TinyLlama via [Ollama](https://ollama.com) |
| Server    | Python HTTP server (or any static server) |

---

## 🚀 Getting Started

### 1. Install Ollama

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

### 2. Pull the AI model

```bash
ollama pull tinyllama
```

### 3. Enable CORS

```bash
sudo mkdir -p /etc/systemd/system/ollama.service.d

sudo tee /etc/systemd/system/ollama.service.d/override.conf << 'EOF'
[Service]
Environment="OLLAMA_ORIGINS=*"
EOF

sudo systemctl daemon-reload
sudo systemctl restart ollama
```

### 4. Run the chatbot

```bash
cd chatbot
python3 -m http.server 8080
```

Then open your browser at:
```
http://localhost:8080
```

---

## 📁 Project Structure

```
chatbot/
├── index.html   # App structure (HTML)
├── style.css    # All styling (CSS)
├── app.js       # All logic (JavaScript)
└── README.md    # This file
```

---

## ⚙️ Configuration

To change the AI model, edit this line in `app.js`:

```js
const MODEL = 'tinyllama'; // change to 'mistral', 'llama3', 'phi3', etc.
```

Then pull the new model first:
```bash
ollama pull mistral
```

---

## 👤 Author

**Abdessamad Bouabbadi**
- 🎓 Student at 1337 School — Khouribga, Morocco (42 Network)
- 💻 Software Developer
- 📍 Ouedzem, Morocco

---

## 📄 License

MIT — free to use, modify, and share.
