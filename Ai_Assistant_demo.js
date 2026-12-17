

//duodot - AI ASSISTANT DEMO

document.addEventListener("DOMContentLoaded", function () {

    const chatMessages = document.getElementById("chatMessages");
    const userMessage = document.getElementById("userMessage");
    const sendButton = document.getElementById("sendMessage");

    if (!chatMessages || !userMessage || !sendButton) return;

    // Display a message in the chat
    function addMessage(message, sender) {

        const messageElement = document.createElement("div");

        messageElement.classList.add("chat-message", sender);
        messageElement.textContent = message;

        chatMessages.appendChild(messageElement);

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Generate demo responses
    function getResponse(message) {

        const text = message.toLowerCase();

        if (text.includes("campaign")) {
            return "You can create a new campaign from the Create Campaign page.";
        }

        if (text.includes("budget")) {
            return "Set a budget according to your business goals and available resources.";
        }

        if (text.includes("audience")) {
            return "Identify your ideal customers by considering their interests, location and age group.";
        }

        if (text.includes("instagram")) {
            return "You can plan Instagram campaigns using posts, stories and reels.";
        }

        if (text.includes("help")) {
            return "Visit our Help page to learn more about DUODOT.";
        }

        return "I can help you plan your advertising. Tell me about your business, target audience and campaign goal.";
    }

    // Welcome message
    addMessage(
        "Hello! Welcome to DUODOT. How can I help you plan your advertising today?",
        "assistant"
    );

    // Send message
    function sendMessage() {

        const message = userMessage.value.trim();

        if (message === "") return;

        addMessage(message, "user");

        userMessage.value = "";

        setTimeout(function () {
            const response = getResponse(message);
            addMessage(response, "assistant");
        }, 500);
    }

    sendButton.addEventListener("click", sendMessage);

    userMessage.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            event.preventDefault();
            sendMessage();
        }

    });

});