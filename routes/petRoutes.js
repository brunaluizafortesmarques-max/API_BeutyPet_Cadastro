const express = require("express");
const router = express.Router();

const Pet = require("../models/Pet");

router.post("/", async (req, res) => {

    const pet = await Pet.create(req.body);

    res.status(201).json(pet);
});

router.get("/", async (req, res) => {

    const pets = await Pet.find().populate("dono");

    res.json(pets);
});

router.get("/:id", async (req, res) => {

    const pet = await Pet.findById(req.params.id)
        .populate("dono");

    res.json(pet);
});

router.put("/:id", async (req, res) => {

    const pet = await Pet.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(pet);
});

router.delete("/:id", async (req, res) => {

    await Pet.findByIdAndDelete(req.params.id);

    res.json({
        mensagem: "Pet removido"
    });
});

module.exports = router;