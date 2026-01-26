const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatWindow = document.getElementById("chat-window");
const modelSelect = document.getElementById("model");

const statusEl = document.getElementById("status");
const modelUsedEl = document.getElementById("model-used");
const tokensEl = document.getElementById("tokens");
const latencyEl = document.getElementById("latency");
const costEl = document.getElementById("cost");

const cannedResponses = [
  "Great question — GPT-4o tends to excel at multi-step reasoning tasks with fast latency.",
  "If you want consistent reasoning depth, GPT-4 Turbo is a strong default for production tests.",
  "Claude 3.5 Sonnet can be strong for structured reasoning, especially with long context.",
];

const getTokenEstimate = (text) => Math.max(8, Math.ceil(text.trim().length / 4));

const formatCost = (tokens) => `$${(tokens * 0.00012).toFixed(3)}`;

const addBubble = (text, role) => {
  const bubble = document.createElement("div");
  bubble.className = `bubble ${role}`;
  bubble.textContent = text;
  chatWindow.appendChild(bubble);
  chatWindow.scrollTop = chatWindow.scrollHeight;
};

const updateStats = (prompt, response) => {
  const inputTokens = getTokenEstimate(prompt);
  const outputTokens = getTokenEstimate(response);
  const latency = (0.8 + Math.random() * 0.9).toFixed(2);
  const totalTokens = inputTokens + outputTokens;

  statusEl.textContent = "Success";
  modelUsedEl.textContent = modelSelect.value;
  tokensEl.textContent = `${inputTokens} input / ${outputTokens} output`;
  latencyEl.textContent = `${latency} seconds`;
  costEl.textContent = formatCost(totalTokens);
};

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const prompt = chatInput.value.trim();
  if (!prompt) {
    return;
  }

  addBubble(prompt, "user");
  chatInput.value = "";

  const response = cannedResponses[Math.floor(Math.random() * cannedResponses.length)];
  addBubble(response, "assistant");
  updateStats(prompt, response);
});
