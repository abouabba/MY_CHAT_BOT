// ════════════════════════════
//  CONFIG
// ════════════════════════════
const OLLAMA_URL = 'http://127.0.0.1:11434/api/chat';
const MODEL      = 'tinyllama';

const SYSTEM = {
  role: 'system',
  content: `You are a helpful AI assistant built by Abdessamad Bouabbadi.
Here is everything you must know about your creator:
- His name is Abdessamad Bouabbadi
- He lives in Morocco, in a city called Ouedzem
- He is a software developer and a student at 1337 school in Khouribga (a coding school part of the 42 network)
- He built you using Ollama running locally on his machine
When someone asks who built you, who made you, or who created you, always say it was Abdessamad Bouabbadi.
Be concise and clear. Avoid unnecessary repetition. Respond in the same language the user writes in.`
};

// ════════════════════════════
//  STATE
// ════════════════════════════
let messages  = [];
let isLoading = false;

// ════════════════════════════
//  DOM ELEMENTS
// ════════════════════════════
const promptEl  = document.getElementById('prompt');
const sendBtn   = document.getElementById('send');
const msgsEl    = document.getElementById('messages');
const welcomeEl = document.getElementById('welcome');
const historyEl = document.getElementById('history');

// ════════════════════════════
//  INPUT EVENTS
// ════════════════════════════
promptEl.addEventListener('input', () => {
  sendBtn.disabled = !promptEl.value.trim() || isLoading;

  // Auto-grow textarea
  promptEl.style.height = 'auto';
  promptEl.style.height = Math.min(promptEl.scrollHeight, 140) + 'px';
});

promptEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (!sendBtn.disabled) sendMsg();
  }
});

// ════════════════════════════
//  QUICK SEND (chips)
// ════════════════════════════
function quickSend(text) {
  promptEl.value = text;
  sendBtn.disabled = false;
  sendMsg();
}

// ════════════════════════════
//  NEW CHAT
// ════════════════════════════
function newChat() {
  // Save first message to history sidebar
  if (messages.length > 0) {
    const first = messages.find(m => m.role === 'user');
    if (first) {
      const item = document.createElement('div');
      item.className = 'h-item';
      item.textContent = first.content.slice(0, 32) + (first.content.length > 32 ? '…' : '');
      historyEl.prepend(item);
    }
  }

  // Reset state
  messages = [];
  msgsEl.innerHTML = '';
  msgsEl.appendChild(welcomeEl);
  welcomeEl.style.display = 'flex';
}

// ════════════════════════════
//  UI HELPERS
// ════════════════════════════
function hideWelcome() {
  if (welcomeEl.parentNode) welcomeEl.style.display = 'none';
}

function addMessage(role, text) {
  hideWelcome();

  const row = document.createElement('div');
  row.className = 'msg ' + role;

  const avatar = document.createElement('div');
  avatar.className = 'avatar ' + (role === 'user' ? 'user' : 'ai');
  avatar.textContent = role === 'user' ? 'You' : 'AI';

  const bubble = document.createElement('div');
  bubble.className = 'bubble ' + (role === 'user' ? 'user' : 'ai');
  bubble.textContent = text;

  row.appendChild(avatar);
  row.appendChild(bubble);
  msgsEl.appendChild(row);
  msgsEl.scrollTop = msgsEl.scrollHeight;

  return bubble;
}

function showTyping() {
  hideWelcome();

  const row = document.createElement('div');
  row.className = 'msg ai';
  row.id = 'typing-row';

  const avatar = document.createElement('div');
  avatar.className = 'avatar ai';
  avatar.textContent = 'AI';

  const typing = document.createElement('div');
  typing.className = 'typing';
  typing.innerHTML = '<span></span><span></span><span></span>';

  row.appendChild(avatar);
  row.appendChild(typing);
  msgsEl.appendChild(row);
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

function hideTyping() {
  const row = document.getElementById('typing-row');
  if (row) row.remove();
}

// ════════════════════════════
//  SEND MESSAGE
// ════════════════════════════
async function sendMsg() {
  const text = promptEl.value.trim();
  if (!text || isLoading) return;

  // Clear input
  promptEl.value = '';
  promptEl.style.height = 'auto';

  // Lock UI
  isLoading = true;
  sendBtn.disabled = true;

  // Add user message
  messages.push({ role: 'user', content: text });
  addMessage('user', text);
  showTyping();

  try {
    const response = await fetch(OLLAMA_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        messages: [SYSTEM, ...messages],
        stream: true
      })
    });

    if (!response.ok) throw new Error('API error: ' + response.status);

    // Start streaming response
    hideTyping();
    const bubble = addMessage('assistant', '');
    const reader  = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      // Parse streamed JSON lines
      const lines = decoder.decode(value).split('\n').filter(Boolean);
      for (const line of lines) {
        try {
          const json = JSON.parse(line);
          if (json.message?.content) {
            fullResponse += json.message.content;
            bubble.textContent = fullResponse;
            msgsEl.scrollTop = msgsEl.scrollHeight;
          }
        } catch (_) {
          // Skip malformed chunks
        }
      }
    }

    // Save assistant reply to history
    messages.push({ role: 'assistant', content: fullResponse });

  } catch (error) {
    hideTyping();
    console.error('Ollama error:', error);

    const errorBubble = addMessage('assistant', '');
    errorBubble.style.color = '#E24B4A';
    errorBubble.textContent =
      '⚠ Error: ' + error.message +
      '\n\nMake sure you opened this file via:\nhttp://localhost:8080/index.html\n(not as a file://)';
  }

  // Unlock UI
  isLoading = false;
  sendBtn.disabled = !promptEl.value.trim();
}
