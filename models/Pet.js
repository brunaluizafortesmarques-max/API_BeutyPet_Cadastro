const mongoose = require("mongoose");

const PetSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },

    especie: {
        type: String,
        required: true
    },

    raca: {
        type: String
    },

    idade: {
        type: Number
    },

    dono: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Cliente"
    }
});

module.exports = mongoose.model("Pet", PetSchema);