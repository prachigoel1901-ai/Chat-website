# 💬🤖 ConvoVerse AI – Public Chat Room & AI Assistant

ConvoVerse AI is a web-based communication platform that combines a **real-time public chat room** with an **AI-powered assistant**. The application allows users to communicate instantly in a common chat room while also interacting with an intelligent AI chatbot for answering queries and assisting with conversations.

The project demonstrates **real-time communication** using **Socket.IO** and **AI integration** using the **Google Gemini API**, all built with **Node.js**, **Express.js**, **HTML**, **CSS**, and **JavaScript**.

---

## 🚀 Features

### 💬 Public Chat Room
- Real-time public chat for all connected users
- Instant message broadcasting using Socket.IO
- Live communication without page refresh
- Multiple users can chat simultaneously
- Fast and responsive messaging experience

### 🤖 AI Assistant
- Dedicated AI chat interface
- Intelligent responses powered by Google Gemini
- Instant AI-generated replies
- Supports general conversations and question answering

### 🎨 User Interface
- Modern welcome page
- Clean and responsive design
- Easy navigation between Public Chat and AI Assistant
- Interactive and user-friendly interface

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Real-Time Communication
- Socket.IO

### AI Integration
- Google Gemini API
- @google/genai

### Environment Variables
- dotenv

---

## 📂 Project Structure

```text
Ai-Chat-website/
│── server.js
│── package.json
│── package-lock.json
│── welcome.html
│── index.html
│── second.html
│── welcome.css
│── style.css
│── chat.css
│── first.js
│── message.js
│── .env
│── .gitignore
│── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/prachigoel1901-ai/Ai-Chat-website.git
```

### Navigate to the project

```bash
cd Ai-Chat-website
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Replace `YOUR_GEMINI_API_KEY` with your own API key from Google AI Studio.

### Start the server

```bash
node server.js
```

### Open your browser

```
http://localhost:3000
```

---

# 📸 Screenshots

## 🏠 Welcome Page

<img width="631" height="292" alt="image" src="https://github.com/user-attachments/assets/cc640fce-19d6-4410-a8ea-3878317ab2fe" />


 <img width="631" height="292" alt="image" src="https://github.com/user-attachments/assets/7088624d-fb2e-4204-9223-77d6195625ad" />

---

## 💬 Public Chat Room


<img width="640" height="293" alt="image" src="https://github.com/user-attachments/assets/8a0db343-a2c7-4cd5-96c7-5098fbf6b281" />


---

## 🤖 AI Assistant


<img width="640" height="341" alt="image" src="https://github.com/user-attachments/assets/97c4b8f2-062c-44fb-98c7-66e611a935cb" />


---

## 📖 How It Works

### 💬 Public Chat Room

1. Start the Node.js server.
2. Open the application in multiple browser tabs or devices.
3. Every connected user joins the same public chat room.
4. When a user sends a message, Socket.IO instantly broadcasts it to all connected users.
5. All users receive the message in real time without refreshing the page.

### 🤖 AI Assistant

1. Navigate to the AI Assistant section.
2. Enter a prompt or question.
3. The request is sent to the Express backend.
4. The backend communicates with the Google Gemini API.
5. Gemini generates an intelligent response.
6. The reply is displayed instantly in the AI chat interface.

---

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building real-time web applications using Socket.IO
- Backend development with Node.js and Express.js
- Creating RESTful API endpoints
- Integrating Google Gemini AI into a web application
- Managing environment variables using dotenv
- Event-driven programming
- Client-server communication
- Developing responsive user interfaces using HTML, CSS, and JavaScript

---

## ✨ Future Enhancements

- 🔐 User Authentication
- 👤 User Profiles
- 🔒 Private Chat Rooms
- 😊 Emoji Support
- 📎 File Sharing
- 🖼️ Image Sharing
- 💾 Chat History Storage
- 🌙 Dark Mode
- 🟢 Online/Offline User Status
- 📱 Mobile Responsiveness Improvements
- 🎤 Voice-Based AI Assistant
- 🌍 Multi-language Support

---

## 👩‍💻 Author

**Prachi Goel**

GitHub: https://github.com/prachigoel1901-ai

---

## 📜 Internship Project

Developed as part of the **CodTech Web Development Internship** using **HTML, CSS, JavaScript, Node.js, Express.js, Socket.IO, and Google Gemini API** to demonstrate **real-time web communication** and **AI-powered conversational capabilities**.

---

## ⭐ Support

If you found this project useful or interesting, consider giving it a ⭐ on GitHub!
