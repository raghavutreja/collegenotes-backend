const { Schema } = require("mongoose");
const passportLocalMongoose=require("passport-local-mongoose");

const UserSchema=new Schema({
    username:{
        type:String,
        required:true,
    },
    Rollno:{
        type:Number,
        required:true,
        unique:true
    },
    email:{
        unique:true,
        type:String,
        required:true,
    },
    role:{
        type:String,
        default:"user"
    }
});

module.exports={ UserSchema };