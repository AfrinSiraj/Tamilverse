// 🎤 Voice Assistant for Tamilverse Search
const voiceBtn = document.getElementById("voiceSearchBtn");
const voiceStatus = document.getElementById("voiceStatus");

// Check for browser support
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.lang = 'en-IN'; // Use 'ta-IN' for Tamil later
recognition.interimResults = false;
recognition.maxAlternatives = 1;

// When button is clicked
voiceBtn.onclick = () => {
  voiceStatus.textContent = "🎙️ Listening...";
  recognition.start();
};

// When speech is captured
recognition.onresult = (event) => {
  const speech = event.results[0][0].transcript.toLowerCase();
  voiceStatus.textContent = `✅ You said: "${speech}"`;

  // 🎯 Type into search bar
  const searchInput = document.getElementById("searchInput");
  searchInput.value = speech;

  // 🔍 Trigger your normal search function
  if (typeof searchSites === "function") {
    searchSites();
  } else {
    console.warn("searchSites() function not found");
  }
};

// Optional: Error handling
recognition.onerror = (event) => {
  voiceStatus.textContent = `⚠️ Error: ${event.error}`;
};
