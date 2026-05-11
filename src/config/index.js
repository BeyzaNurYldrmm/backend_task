module.exports = {
    "LOG_LEVEL": process.env.LOG_LEVEL || "DEBUG",
    "CONNECTION_STRING": process.env.CONNECTION_STRING || "mongodb://localhost:27017/BACKEND_TASK",
    "JWT_SECRET": process.env.JWT_SECRET || "mysecretkey"
    }