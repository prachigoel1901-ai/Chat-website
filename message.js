const socket = io();

/* USERNAME */

let username =
    localStorage.getItem("username");

if(username){

    document.getElementById(
        "profile-name"
    ).innerText = username;
}

/* LOAD OLD CHATS */

let oldChats =
    JSON.parse(
        localStorage.getItem("chats")
    ) || [];

oldChats.forEach((data) => {

    displayMessage(data);

});

/* SEND MESSAGE */

function sendMessage(){

    let input =
        document.getElementById(
            "message-input"
        );

    let message = input.value;

    if(message.trim() === ""){
        return;
    }

    let data = {
        user: username,
        text: message
    };

    socket.emit(
        "send-message",
        data
    );

    input.value = "";
}

/* RECEIVE MESSAGE */

socket.on(
    "receive-message",
    (data) => {

        displayMessage(data);

        saveMessage(data);

    }
);

/* DISPLAY MESSAGE */

function displayMessage(data){

    let messageBox =
        document.createElement("div");

    messageBox.classList.add(
        "message"
    );

    messageBox.innerHTML =
        `<strong>${data.user}</strong><br>${data.text}`;

    document.getElementById(
        "messages-area"
    ).appendChild(messageBox);

}

/* SAVE MESSAGE */

function saveMessage(data){

    let chats =
        JSON.parse(
            localStorage.getItem("chats")
        ) || [];

    chats.push(data);

    localStorage.setItem(
        "chats",
        JSON.stringify(chats)
    );
}
/* LOAD CONTACTS */

let savedContacts =
    JSON.parse(
        localStorage.getItem("contacts")
    ) || [];

savedContacts.forEach((contact) => {

    showContact(contact);

});

/* ADD CONTACT */

function addContact(){

    let contactName =
        prompt("Enter contact name");

    if(
        !contactName ||
        contactName.trim() === ""
    ){
        return;
    }

    showContact(contactName);

    saveContact(contactName);
}

/* SHOW CONTACT */

function showContact(contact){

    let contactBox =
        document.createElement("div");

    contactBox.classList.add(
        "contact"
    );

    contactBox.innerText =
        contact;

    document.getElementById(
        "contacts-list"
    ).appendChild(contactBox);
}

/* SAVE CONTACT */

function saveContact(contact){

    let contacts =
        JSON.parse(
            localStorage.getItem("contacts")
        ) || [];

    contacts.push(contact);

    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );
}