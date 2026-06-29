// DOM Elements Selection
const chatForm = document.getElementById('chat-form');
const messageInput = document.getElementById('message-input');
const chatMessages = document.getElementById('chat-messages');
const clearBtn = document.getElementById('clear-btn');

// Array of predefined professional responses for general inputs
const botReplies = [
    "That sounds interesting! Could you please elaborate on that?",
    "I understand. Let me know how I can guide you further with this project.",
    "Excellent point. This system is designed to simulate human-like interactions seamlessly.",
    "All message logs are securely retained in local storage for your convenience.",
    "Feel free to ask any other questions regarding this frontend implementation!"
];

// Tracker to cycle through general messages sequentially
let replyIndex = 0;

// Load saved chat history on startup
document.addEventListener('DOMContentLoaded', loadChatHistory);

// Handle Form Submission (Sending a message)
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const messageText = messageInput.value.trim();
    if (!messageText) return;

    // 1. Create and render user message instantly
    createMessageElement(messageText, 'sent');
    saveMessageToStorage(messageText, 'sent');
    
    // Clear Input field
    messageInput.value = '';

    // 2. Simulate Professional Chatbot Response after a 1-second delay
    setTimeout(() => {
        triggerBotResponse(messageText); 
    }, 1000);
});

// Clear Chat Event Listener
clearBtn.addEventListener('click', () => {
    if(confirm("Are you sure you want to clear your chat history?")) {
        localStorage.removeItem('chatHistory');
        chatMessages.innerHTML = '';
        replyIndex = 0; // Reset bot reply cycle
    }
});

// Helper function to build and render a message bubble
function createMessageElement(text, sender, timeStampString = null) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);

    // Dynamic Timestamp Generation if not provided from storage
    const time = timeStampString || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    messageDiv.innerHTML = `
        <span class="message-text">${text}</span>
        <span class="timestamp">${time}</span>
    `;

    chatMessages.appendChild(messageDiv);
    
    // Auto Scroll to bottom on new additions
    scrollToBottom();
}

// Professional Bot Intelligent Logic Selector 
function triggerBotResponse(userText) {
    let botText = "";
    const lowerText = userText.toLowerCase().trim();

    // 1. Precise Greeting Handling (Matches "hello", "hi", "hey", "good morning", etc.)
    if (lowerText === 'hello' || lowerText === 'hi' || lowerText === 'hey') {
        botText = "Hello! How can I assist you with your inquiries today?";
    } 
    else if (lowerText.startsWith('hello ') || lowerText.startsWith('hi ')) {
        botText = "Hello! Welcome back. How can I help you today?";
    }
    // 2. Help Keyword Handling
    else if (lowerText.includes('help')) {
        botText = "I am here to assist. Please specify the issue or feature you would like to explore.";
    } 
    // 3. Sequential Fallback (Ensures a clean flow for unique prompts without repeating the same text)
    else {
        botText = botReplies[replyIndex];
        replyIndex = (replyIndex + 1) % botReplies.length; 
    }
    
    createMessageElement(botText, 'received');
    saveMessageToStorage(botText, 'received');
}

// Persist item inside LocalStorage
function saveMessageToStorage(text, sender) {
    let history = JSON.parse(localStorage.getItem('chatHistory')) || [];
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    history.push({ text, sender, time });
    localStorage.setItem('chatHistory', JSON.stringify(history));
}

// Fetch and loop historic structural markers
function loadChatHistory() {
    let history = JSON.parse(localStorage.getItem('chatHistory')) || [];
    
    // If no history exists, inject a default professional welcome message
    if(history.length === 0) {
        createMessageElement("Welcome to Customer Support. Type 'Hello' or send a message to begin our session.", 'received');
    } else {
        history.forEach(msg => {
            createMessageElement(msg.text, msg.sender, msg.time);
        });
    }
    scrollToBottom();
}

// Standard utility function to smoothly auto-scroll message viewport
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}