const chatLauncher = document.querySelector("#chat-launcher");
const chatPanel = document.querySelector("#chat-panel");
const chatClose = document.querySelector("#chat-close");
const chatMessages = document.querySelector("#chat-messages");
const chatCompose = document.querySelector("#chat-compose");
const chatInput = document.querySelector("#chat-input");
const chatQuickReplies = document.querySelector("#chat-quick-replies");
const chatStorageKey = "bilim-online-chat";
let cloudChatUser = null;
let chatMessageListener = null;
let liveChatStarted = false;
let liveChatMessages = [];
let liveBotReplies = [];
let pendingChatMessages = [];
const botReplyTimers = new Set();

function getChatTime() {
  return new Intl.DateTimeFormat("uz-UZ", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date());
}

function loadChatHistory() {
  try {
    const history = JSON.parse(localStorage.getItem(chatStorageKey) || "[]");
    return Array.isArray(history) ? history.slice(-50) : [];
  } catch {
    return [];
  }
}

function saveChatHistory(history) {
  try {
    localStorage.setItem(chatStorageKey, JSON.stringify(history.slice(-50)));
  } catch {
    // Chat remains usable when browser storage is unavailable.
  }
}

let chatHistory = loadChatHistory();

function renderMessage(message) {
  const row = document.createElement("div");
  row.className = `chat-message ${message.sender === "user" ? "chat-message-user" : "chat-message-agent"}`;

  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  bubble.textContent = message.text;

  const time = document.createElement("time");
  time.className = "chat-time";
  time.textContent = message.time;

  row.append(bubble, time);
  chatMessages.append(row);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function renderChatHistory() {
  chatMessages.querySelectorAll(".chat-message, .chat-day").forEach((message) => message.remove());
  const day = document.createElement("div");
  day.className = "chat-day";
  day.textContent = "Bugun";
  chatMessages.append(day);
  if (!chatHistory.length) {
    renderMessage({
      sender: "agent",
      text: "Salom! Men Bilim yordamchisiman. Qanday mavzuda yordam bera olaman?",
      time: getChatTime()
    });
  } else {
    chatHistory.forEach(renderMessage);
  }
}

function getChatReply(text) {
  const message = text.toLowerCase();
  if (/test|savol|quiz/.test(message)) {
    return "Test bo‘limiga kirib, o‘zingizga mos fanni tanlang. Har bir javobdan so‘ng natijangiz va tahlilingiz darhol ko‘rinadi.";
  }
  if (/reja|vazifa|topshiriq|dars/.test(message)) {
    return "“O‘qish rejam” bo‘limiga vazifa qo‘shishingiz mumkin. Har bir vazifa uchun vaqt belgilab, bajarilgach belgilang.";
  }
  if (/diqqat|taymer|pomodoro|vaqt/.test(message)) {
    return "Diqqat taymeri 25 daqiqalik fokus sessiyasini boshlaydi. Sessiya tugaganda qisqa tanaffus qilishni unutmang.";
  }
  if (/kitob|darslik|kutubxon/.test(message)) {
    return "Kitoblar bo‘limida genre va auditoriyaga ko‘ra qidirish mumkin. Bir kitobni ochib o‘qishni hamda xatboshlashni boshlashingiz mumkin.";
  }
  if (/salom|assalom|hayr/.test(message)) {
    return "Salom! Bugun qanday fanni o‘rganishni xohlaysiz?";
  }
  if (/rahmat|yaxshi/.test(message)) {
    return "Rozi bo‘ling! Yana savolingiz bo‘lsa, shu yerda yozishingiz mumkin.";
  }
  return "Savolingizni tushundim. Fan, test, kitob, o‘qish rejasi yoki diqqat taymeri haqida so‘rang — men yo‘l ko‘rsataman.";
}

function showTyping() {
  const typing = document.createElement("div");
  typing.className = "chat-message chat-message-agent chat-typing";
  typing.innerHTML = '<span></span><span></span><span></span>';
  chatMessages.append(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return typing;
}

function sendChatMessage(text) {
  const cleanText = text.trim();
  if (!cleanText) return;

  if (window.BilimCloud?.isAvailable() && cloudChatUser) {
    const pendingMessage = {
      id: `pending-${Date.now()}`,
      text: cleanText,
      uid: cloudChatUser.uid,
      name: cloudChatUser.displayName || "Siz",
      photoURL: cloudChatUser.photoURL || null,
      createdAt: new Date().toISOString(),
      pending: true
    };
    pendingChatMessages.push(pendingMessage);
    renderLiveChat(liveChatMessages);

    const typing = showTyping();
    window.BilimCloud.sendChatMessage(cleanText)
      .then(() => {
        const timer = window.setTimeout(() => {
          botReplyTimers.delete(timer);
          typing.remove();
          const agentMessage = {
            sender: "agent",
            text: getChatReply(cleanText),
            time: getChatTime(),
            createdAt: new Date().toISOString()
          };
          liveBotReplies.push(agentMessage);
          if (liveBotReplies.length > 20) liveBotReplies.shift();
          renderLiveChat(liveChatMessages);
        }, 700);
        botReplyTimers.add(timer);
      })
      .catch((error) => {
        typing.remove();
        pendingChatMessages = pendingChatMessages.filter((message) => message.id !== pendingMessage.id);
        liveBotReplies.push({
          sender: "agent",
          text: `Xabar yuborilmadi: ${error.message}`,
          time: getChatTime(),
          createdAt: new Date().toISOString()
        });
        if (liveBotReplies.length > 20) liveBotReplies.shift();
        renderLiveChat(liveChatMessages);
      });
    chatInput.value = "";
    chatQuickReplies.hidden = true;
    return;
  }

  if (window.BilimCloud?.isAvailable()) {
    window.BilimCloud.signIn()
      .then(() => {
        if (window.firebase?.auth()?.currentUser) {
          window.BilimCloud.sendChatMessage(cleanText).catch((error) => {
            renderMessage({
              sender: "agent",
              text: `Xabar yuborilmadi: ${error.message}`,
              time: getChatTime()
            });
          });
        }
      })
      .catch((error) => {
        renderMessage({
          sender: "agent",
          text: `Google orqali kirish kerak: ${error.message}`,
          time: getChatTime()
        });
      });
    chatInput.value = "";
    chatQuickReplies.hidden = true;
    return;
  }

  const userMessage = { sender: "user", text: cleanText, time: getChatTime() };
  chatHistory.push(userMessage);
  saveChatHistory(chatHistory);
  renderMessage(userMessage);

  chatInput.value = "";
  chatQuickReplies.hidden = true;
  const typing = showTyping();

  window.setTimeout(() => {
    typing.remove();
    const agentMessage = { sender: "agent", text: getChatReply(cleanText), time: getChatTime() };
    chatHistory.push(agentMessage);
    saveChatHistory(chatHistory);
    renderMessage(agentMessage);
  }, 650);
}

function clearChatMessages() {
  chatMessages.querySelectorAll(".chat-message, .chat-day").forEach((message) => message.remove());
  const day = document.createElement("div");
  day.className = "chat-day";
  day.textContent = "Umumiy chat";
  chatMessages.prepend(day);
}

function renderLiveChat(messages) {
  liveChatMessages = messages;
  clearChatMessages();
  pendingChatMessages = pendingChatMessages.filter(
    (pending) => !messages.some((message) => message.text === pending.text && message.uid === pending.uid)
  );
  const visiblePendingMessages = [...pendingChatMessages];
  const botMessages = liveBotReplies.map((reply) => ({
    id: `bot-${reply.createdAt || reply.time}`,
    text: reply.text,
    uid: "__bilim_assistant",
    name: "Bilim yordamchisi",
    photoURL: null,
    createdAt: reply.createdAt || null
  }));
  const combinedMessages = [...messages, ...visiblePendingMessages, ...botMessages].sort((a, b) => {
    const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return aTime - bTime;
  });

  if (!combinedMessages.length) {
    const empty = document.createElement("div");
    empty.className = "chat-live-empty";
    empty.textContent = "Hali xabar yo‘q. Birinchi bo‘lib salom ayting!";
    chatMessages.append(empty);
  }
  combinedMessages.forEach((message) => {
    const row = document.createElement("div");
    row.className = `chat-message ${message.uid === cloudChatUser?.uid ? "chat-message-user" : "chat-message-agent"}`;

    if (message.uid !== cloudChatUser?.uid) {
      const name = document.createElement("span");
      name.className = "chat-human-name";
      name.textContent = message.name;
      row.append(name);
    }

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.textContent = message.text;

    const time = document.createElement("time");
    time.className = "chat-time";
    const date = message.createdAt ? new Date(message.createdAt) : new Date();
    time.textContent = Number.isNaN(date.getTime())
      ? getChatTime()
      : new Intl.DateTimeFormat("uz-UZ", { hour: "2-digit", minute: "2-digit" }).format(date);

    row.append(bubble, time);
    chatMessages.append(row);
  });
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function startLiveChat(user) {
  cloudChatUser = user;
  if (chatMessageListener) chatMessageListener();
  chatMessageListener = window.BilimCloud.watchChatMessages(
    (messages) => {
      liveChatStarted = true;
      renderLiveChat(messages);
    },
    (error) => {
      const agentMessage = {
        sender: "agent",
        text: `Chatga ulanib bo‘lmadi. Firebase chat ruxsatlarini tekshiring. Xato: ${error.message}`,
        time: getChatTime()
      };
      renderMessage(agentMessage);
    }
  );
  const status = document.querySelector(".chat-agent p");
  if (status) status.innerHTML = '<span aria-hidden="true"></span> Umumiy chat va yordamchi';
  chatQuickReplies.hidden = false;
}

function stopLiveChat() {
  cloudChatUser = null;
  liveChatStarted = false;
  liveChatMessages = [];
  liveBotReplies = [];
  pendingChatMessages = [];
  botReplyTimers.forEach((timer) => window.clearTimeout(timer));
  botReplyTimers.clear();
  if (chatMessageListener) chatMessageListener();
  chatMessageListener = null;
  const status = document.querySelector(".chat-agent p");
  if (status) status.innerHTML = '<span aria-hidden="true"></span> Google kirish talab qilinadi';
  renderChatHistory();
}

function openChat() {
  chatPanel.hidden = false;
  chatPanel.setAttribute("aria-hidden", "false");
  chatLauncher.setAttribute("aria-expanded", "true");
  chatLauncher.setAttribute("aria-label", "Chatni yopish");
  window.requestAnimationFrame(() => chatPanel.classList.add("is-open"));
  window.requestAnimationFrame(() => chatInput.focus());
}

function closeChat() {
  chatPanel.classList.remove("is-open");
  chatPanel.setAttribute("aria-hidden", "true");
  chatLauncher.setAttribute("aria-expanded", "false");
  chatLauncher.setAttribute("aria-label", "Chatni ochish");
  window.setTimeout(() => {
    if (!chatPanel.classList.contains("is-open")) chatPanel.hidden = true;
  }, 180);
  chatLauncher.focus();
}

chatLauncher.addEventListener("click", () => {
  if (chatPanel.classList.contains("is-open")) closeChat();
  else openChat();
});
chatClose.addEventListener("click", closeChat);
chatCompose.addEventListener("submit", (event) => {
  event.preventDefault();
  sendChatMessage(chatInput.value);
});
chatQuickReplies.addEventListener("click", (event) => {
  const button = event.target.closest("[data-chat-question]");
  if (!button) return;
  sendChatMessage(button.dataset.chatQuestion);
});

if (window.BilimCloud) {
  window.BilimCloud.onAuthStateChanged((user) => {
    if (user) startLiveChat(user);
    else stopLiveChat();
  });
}

renderChatHistory();
