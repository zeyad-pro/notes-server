import mongoose from "mongoose";

const NotesSchema = new mongoose.Schema({
  userid: {
    type: String,
    required: [true, "please add user id"],
  },
  title: {
    type: String,
    required: [true, "please add title"],
    maxlength: [20, "title cannot be more than 20 letters"],
  },
  description: {
    type: String,
    required: true,
    maxlength: [200, "description cannot be more than 200 letters"],
  },
  color: {
    type: String,
    default: "#000",
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Notesc", NotesSchema);
