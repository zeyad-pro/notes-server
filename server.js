import express from "express";
import dotenv from "dotenv";
import notes from "./routes/notes.js";
import cors from "cors"
import users from "./routes/users.js"
import ConnectDB from "./config/db.js"
const PORT = 3001;
const app = express();

//

dotenv.config({
  path: "./config/config.env",
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors())
app.use("/notes", notes);
app.use("/users", users);

// server
app.get("/", (req, res) => {
  res.send("<h1>hello world</h1><a href='/notes/api'>go to api 1</a>");
});

app.listen(PORT, () => {
  try {
    ConnectDB();
    console.log(
      `this mongoose is connected and run in ====>>>>  http://localhost:${PORT}`
    );
  } catch (err) {
    console.error(`ERROR: ${err}`);
    process.exit(1);
  }
});
