// script.js
function sendMessage() {
  const userInput = document.getElementById("user-input");
  const message = userInput.value.trim();
  if (!message) return;

  addMessage("user", message);
  userInput.value = "";

  setTimeout(() => {
    const reply = getBotReply(message);
    addMessage("bot", reply);
  }, 500);
}

function addMessage(sender, text) {
  const chatBox = document.getElementById("chat-box");
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", sender);
  msgDiv.textContent = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(message) {
  message = message.toLowerCase();

  if (message.includes("hello") || message.includes("hey")) {
    return "Hello! How can I help you?";
  } else if (message.includes("hi") || message.includes("hemloo")) {
    return "Hello! How can I help you?";
  } else if (message.includes("your name?")) {
    return "CHATBOT";
  } else if (message.includes("help")) {
    return "Sure! You can ask me anything about this project.";
  } else if (message.includes("by whom")) {
    return "KRISHNA KESHARI.";
  } else if (message.includes("Made by whom")) {
    return "KRISHNA KESHARI.";
  } else if (message.includes("satya kon hai")) {
    return "KRISHNA KESHARI ka ladka hai.";
  } else if (message.includes("satya kya sochta hai")) {
    return "satya sochta h ki hum hosiyar baki sb gandu.";
  } else if (message.includes("what can you do")) {
    return "I can do anything for you.";
  } else if (message.includes("who created you")) {
    return "KRISHNA KESHARI.";
  } else if (message.includes("how you are created?")) {
    return "I'm a simple chatbot created with HTML, CSS, and JavaScript!.";
  } else if (message.includes("how you were created?")) {
    return "I'm a simple chatbot created with HTML, CSS, and JavaScript!.";
  } else if (message.includes("can you tell me a joke")) {
    return "biwi ne pati ka mobile check kiya aur uski taraf ghurte huye pucha- ye chagun halwai kyoo puch raha hai ki khana khaya ya nahi.";
  } else if (message.includes("how can i cancel my subscription")) {
    return "by taking help of customer support of respected website or app.";
  } else if (message.includes("translate good morning to french")) {
    return "bonjour.";
  } else if (message.includes("explain newton's 3th law")) {
    return "Newton's third law of motion states that for every action there is an equal and opposite reaction.This means that when one object exerts a force on another the second object simultaneously exerts a force of equal magnitude and opposite direction on the first object.";
  }
  else {
    return "Sorry, I didn't understand that.";
  }
}