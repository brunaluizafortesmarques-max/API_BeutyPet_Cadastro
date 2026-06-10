const express = require("express");
const router = express.Router();

const Cliente = require("../models/Cliente");

router.post("/", async (req, res) => {
    try {

        const cliente = await Cliente.create(req.body);

        res.status(201).json(cliente);

    } catch (erro) {

        res.status(500).json(erro);

    }
});

router.get("/", async (req, res) => {

    const clientes = await Cliente.find();

    res.json(clientes);
});

router.get("/:id", async (req, res) => {

    const cliente = await Cliente.findById(req.params.id);

    res.json(cliente);
});

router.put("/:id", async (req, res) => {

    const cliente = await Cliente.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(cliente);
});

router.delete("/:id", async (req, res) => {

    await Cliente.findByIdAndDelete(req.params.id);

    res.json({
        mensagem: "Cliente removido"
    });
});

module.exports = router;