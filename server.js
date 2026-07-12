require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(express.json());

const server = http.createServer(app);

const io = new Server(server);

/* GEMINI AI */

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

/* OPEN WELCOME PAGE */

app.get("/", (req, res) => {

    res.sendFile(
        __dirname + "/welcome.html"
    );

});

/* STATIC FILES */

app.use(express.static(__dirname));

/* AI CHAT ROUTE */

app.post("/ai-chat", async (req, res) => {

    try {

        const message = req.body.message;

        console.log("AI Prompt:", message);

        const response = await ai.models.generateContent({

            model: "gemini-2.5-flash",

            contents: message

        });

        res.json({

            reply: response.text

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            reply: "Something went wrong."

        });

    }

});

/* SOCKET.IO CONNECTION */

io.on("connection", (socket) => {

    console.log("A user connected");

    /* RECEIVE MESSAGE */

    socket.on("send-message", (message) => {

        io.emit(

            "receive-message",

            message

        );

    });

    /* USER DISCONNECTED */

    socket.on("disconnect", () => {

        console.log("User disconnected");

    });

});

/* START SERVER */

server.listen(3000, () => {

    console.log(
        "Server running on port 3000"
    );

});