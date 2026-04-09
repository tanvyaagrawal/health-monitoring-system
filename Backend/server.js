require("dotenv").config();
const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const helmet = require("helmet");
const morgan = require("morgan");
const fs = require("fs");
const path = require("path");
const cors = require("cors");
const errorHandler = require("./middleware/error");
const { Server } = require("socket.io");


const app = express();
const server = http.createServer(app);

//  Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.use(cors());
app.use(helmet());
app.use(express.json());

var logStream = fs.createWriteStream(
  path.join(__dirname, "logs/access.log"),
  { flags: "a" }
);
app.use(morgan("dev", { stream: logStream }));

// ================= SOCKET.IO =================
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  //  Receive from Python (IoT)
  socket.on("sensor-data", (data) => {
    console.log("Received from device:", data);

    //  Send to ALL dashboards
    io.emit("sensor-data", data);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

app.use("/api/authenticate", require("./routes/authenticate"));
app.use("/api/authorize", require("./routes/authorize"));

// Error Handler
app.use(errorHandler);
// ================= DB =================
mongoose
  .connect(process.env.DB_PATH)
  .then(() => console.log("DB connected"))
  .catch((err) => console.error(err));

// ================= START SERVER =================
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});