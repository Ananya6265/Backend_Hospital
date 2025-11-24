const express = require('express');
const cors = require('cors');
require('dotenv').config();
const router = require('./Routes/router');
require('./dbConnection');

const hpServer = express();

hpServer.use(cors());
hpServer.use(express.json());

hpServer.get("/", (req, res) => {
    res.send("Backend is running successfully ");
});

hpServer.use(router);

const PORT = process.env.PORT || 3000;

hpServer.listen(PORT, () => {
    console.log(`Server Started on PORT = ${PORT}`);
});
