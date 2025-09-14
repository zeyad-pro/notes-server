import mongoose from "mongoose";

const Userscema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "please add user email"],
  },
  password: {
    type: String,
    required: [true, "please add password"],
    // maxlength: [44, "user cannot be more than 44 letters"],
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("User", Userscema);
