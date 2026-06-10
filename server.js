require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB conectado");
})
.catch((erro) => {
    console.log(erro);
});

app.use("/clientes", require("./routes/clienteRoutes"));

app.listen(process.env.PORT, () => {
    console.log("Servidor rodando");
});