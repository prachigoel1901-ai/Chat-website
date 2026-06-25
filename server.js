const express = require("express");

const http = require("http");

const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app);

const io = new Server(server);

/* OPEN WELCOME PAGE */

app.get("/", (req, res) => {

    res.sendFile(
        __dirname + "/welcome.html"
    );

});

/* STATIC FILES */

app.use(express.static(__dirname));

/* SOCKET CONNECTION */

io.on("connection", (socket) => {

    console.log("A user connected");

    /* RECEIVE MESSAGE */

    socket.on("send-message", (message) => {

        io.emit(
            "receive-message",
            message
        );

    });

    /* DISCONNECT */

    socket.on("disconnect", () => {

        console.log(
            "User disconnected"
        );

    });

});

/* START SERVER */

server.listen(3000, () => {

    console.log(
        "Server running on port 3000"
    );

});