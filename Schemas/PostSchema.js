const { Schema } = require("mongoose");

const PostSchema=new Schema({
    title:{
        required:true,
        type:String,
        unique:true,
    },
    Description:{
        required:true,
        type:String,
    },
    ImageLink:{
        required:true,
        unique:true,
        type:String,
    },
});

module.exports={ PostSchema };