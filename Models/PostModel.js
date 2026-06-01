const { model } = require("mongoose");
const { PostSchema } = require("../Schemas/PostSchema");

const PostModel=new model("Posts",PostSchema);

module.exports={ PostModel };