const { model } = require("mongoose");
const { NoteCard } = require("../Schemas/NoteCard");

const NoteModel=new model("Notes",NoteCard);

module.exports={ NoteModel };