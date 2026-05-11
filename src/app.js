const express = require("express");
const cors = require("cors");
const app = express();
const authRouter = require('./routes/auth');
const taskRouter = require('./routes/tasks');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

app.use(cors());
app.use(express.json());
app.use('/auth', authRouter);
app.use('/', taskRouter);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

module.exports = app;