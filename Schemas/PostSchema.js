const { Schema } = require("mongoose");

const PostSchema=new Schema({
    title:{
        required:true,
        type:String,
    },
    Description:{
        required:true,
        type:String,
    },
    ImageLink:{
        required:true,
        type:String,
    },
});

module.exports={ PostSchema };