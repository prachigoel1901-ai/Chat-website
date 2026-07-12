const socket = io();

/* USERNAME */

let username = localStorage.getItem("username");
let selectedContact = "";

if (username) {
    document.getElementById("profile-name").innerText = username;
}

/* SEND MESSAGE */

async function sendMessage() {

    let input = document.getElementById("message-input");
    let message = input.value;

    if (message.trim() === "") {
        return;
    }

    /* AI CHAT */

    if (selectedContact === "🤖 AI Assistant") {

        // Show your own message
        displayMessage({
            user: username,
            text: message
        });

        saveMessage({
            user: username,
            text: message
        });

        const response = await fetch("/ai-chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const result = await response.json();

        displayMessage({

            user: "🤖 AI Assistant",

            text: result.reply

        });

        saveMessage({

            user: "🤖 AI Assistant",

            text: result.reply

        });

    }

    /* EVERYONE CHAT */

    else {

        let data = {

            user: username,

            text: message

        };

        socket.emit(

            "send-message",

            data

        );

    }

    input.value = "";

}

/* RECEIVE MESSAGE */

socket.on("receive-message", (data) => {

    displayMessage(data);

    saveMessage(data);

});

/* DISPLAY MESSAGE */

function displayMessage(data) {

    let messageBox = document.createElement("div");

    messageBox.classList.add("message");

    messageBox.innerHTML =
        `<strong>${data.user}</strong><br>${data.text}`;

    document.getElementById("messages-area")
        .appendChild(messageBox);

}

/* CLEAR MESSAGES */

function clearMessages() {

    let messages =
        document.querySelectorAll(".message");

    messages.forEach((msg) => {

        msg.remove();

    });

}

/* SAVE MESSAGE */

function saveMessage(data){

    let storageKey;

    if(selectedContact == "🤖 AI Assistant"){

        storageKey =
            username + "_AI";

    }

    else{

        storageKey =
            "Everyone";

    }

    let chats =
        JSON.parse(
            localStorage.getItem(storageKey)
        ) || [];

    chats.push(data);

    localStorage.setItem(

        storageKey,

        JSON.stringify(chats)

    );

}

/* LOAD MESSAGES */

function loadMessages(){

    clearMessages();

    let storageKey;

    if(selectedContact == "🤖 AI Assistant"){

        storageKey =
            username + "_AI";

    }

    else{

        storageKey =
            "Everyone";

    }

    let chats =
        JSON.parse(
            localStorage.getItem(storageKey)
        ) || [];

    chats.forEach((data)=>{

        displayMessage(data);

    });

}

/* LOAD CONTACTS */

showContact("🤖 AI Assistant");
showContact("🌍 Everyone");

/* SHOW CONTACT */

function showContact(contact) {

    let contactBox =
        document.createElement("div");

    contactBox.classList.add("contact");

    contactBox.innerText = contact;

    contactBox.onclick = function () {

        selectedContact = contact;

        loadMessages();

        if (selectedContact == "🤖 AI Assistant") {

            document.getElementById(
                "chat-title"
            ).innerText = "🤖 AI Assistant";

            document.getElementById(
                "chat-subtitle"
            ).innerText =
                "Your Personal AI Assistant";

            document.getElementById(
                "system-message"
            ).innerText =
                "✨ Ask me anything!";

            document.getElementById(
                "message-input"
            ).placeholder =
                "Ask AI anything...";

        }

        else {

            document.getElementById(
                "chat-title"
            ).innerText =
                "🌍 Everyone";

            document.getElementById(
                "chat-subtitle"
            ).innerText =
                "Global Chat Room";

            document.getElementById(
                "system-message"
            ).innerText =
                "🌍 Everyone can see your messages.";

            document.getElementById(
                "message-input"
            ).placeholder =
                "Type a message...";

        }

    };

    document.getElementById(
        "contacts-list"
    ).appendChild(contactBox);

}