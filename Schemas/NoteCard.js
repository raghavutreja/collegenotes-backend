const { Schema } = require("mongoose");

const NoteCard=new Schema({
    title:{
        type:String,
        required:true,
        unique:true,
    },
    Description:{
        type:String,
        required:true,
    },
    DownloadLink:{
        type:String,
        unique:true,
        required:true,
    },
});

module.exports={ NoteCard }; 