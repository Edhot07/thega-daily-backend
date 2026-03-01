const mongoose = require("mongoose");
const { Schema } = mongoose;

const Userschema = new Schema({
  name: String,
  username: {
    required: true,
    unique: true,
    type: String,
  },
  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user",
  },
  password: String,
});

const UserModel = mongoose.model("adminUsers", Userschema);
module.exports = UserModel;
