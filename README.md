# Local AI Chatbot — Ollama

A browser-based chat interface for a locally running language model. Built with vanilla HTML, CSS and JavaScript, it sends conversation messages to the Ollama chat API and renders streamed responses.

## Features

- Streaming AI responses through Ollama's local chat endpoint.
- Dark, responsive chat interface.
- Multi-turn conversation context during the current session.
- New chat action and in-session sidebar previews.
- Model configuration in JavaScript.

## Technology

| Layer | Technology |
| --- | --- |
| Frontend | HTML, CSS, JavaScript |
| Model runtime | Ollama |
| Default model | TinyLlama |
| API | Local HTTP chat endpoint |
| Development server | Python HTTP server or another static server |

## Getting started

### 1. Install Ollama

Install [Ollama](https://ollama.com/) for your operating system and ensure its local service is running.

```bash
ollama pull tinyllama
```

### 2. Clone and serve the frontend

```bash
git clone https://github.com/abouabba/MY_CHAT_BOT.git
cd MY_CHAT_BOT
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080) in your browser.

If Ollama rejects the browser request because of CORS, configure its allowed origins for this specific local frontend origin (`http://127.0.0.1:8080`). Avoid allowing every origin or exposing the Ollama service publicly.

### 3. Configure the model

The default settings in [app.js](app.js) are:

```js
const OLLAMA_URL = 'http://127.0.0.1:11434/api/chat';
const MODEL = 'tinyllama';
```

Use a model you have installed locally if you change the model name.

## Project structure

- [index.html](index.html) — application layout.
- [style.css](style.css) — interface styling.
- [app.js](app.js) — conversation management, interactions and API streaming.
- [ollama_chatbot_ui.html](ollama_chatbot_ui.html) — additional HTML interface.

## Scope and privacy

The default chat endpoint is on the local machine and does not require a cloud model API key. Conversation state is managed in the browser for the current session. This is a learning project, not a production service: review model behavior, network configuration and any external assets before using sensitive information.

## Author

[Abdessamad Bouabbadi](https://github.com/abouabba) — 1337 / 42 Network.
