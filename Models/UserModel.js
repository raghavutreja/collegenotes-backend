const { model } = require("mongoose");
const { UserSchema } = require("../Schemas/UserSchema");
const { default: passportLocalMongoose } = require("passport-local-mongoose");

UserSchema.plugin(passportLocalMongoose);

const UserModel=new model("Users",UserSchema);

module.exports={ UserModel }