// ===============================
// Core Imports
// ===============================
const http = require("http");
const app = require("./app");

// ===============================
// Config Imports
// ===============================
const env = require("./src/config/env");
const { connectDB, sequelize } = require("./src/config/db");
const redis = require("./src/config/redis");

// ===============================
// Socket.IO Setup
// ===============================
const { init } = require("./src/sockets/index");

// ===============================
// Create HTTP Server
// ===============================
const server = http.createServer(app);

// Initialize Socket.IO
const io = init(server);

// Socket events
io.on("connection", (socket) => {
    console.log("🟢 New client connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("🔴 Client disconnected:", socket.id);
    });
});

// ===============================
// Import Models (IMPORTANT ORDER)
// ===============================
require("./src/models/User.model");
require("./src/models/Driver.model");
require("./src/models/Vehicle.model");
require("./src/models/Ride.model");
require("./src/models/Payment.model");

// ===============================
// Start Server Function
// ===============================
const startServer = async () => {
    try {
        // 1️⃣ Connect PostgreSQL
        await connectDB();

        // 2️⃣ Sync Sequelize Models
        // ⚠️ DO NOT use force:true again unless schema breaks
        await sequelize.sync({ alter: true });
        console.log("✅ Database Synced Successfully");

        // 3️⃣ Redis Status Check
        if (redis.status === "ready") {
            console.log("✅ Redis Connected Successfully");
        } else {
            console.log("⚠️ Redis Status:", redis.status);
        }

        // 4️⃣ Start HTTP Server
        server.listen(env.PORT, () => {
            console.log(
                `🚀 Server running in ${env.NODE_ENV} mode on port ${env.PORT}`
            );
        });
    } catch (error) {
        console.error("❌ Error starting server:", error);
        process.exit(1);
    }
};

// ===============================
// Run Server
// ===============================
startServer();
