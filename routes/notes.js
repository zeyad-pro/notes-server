import express from "express";
import {
  getnotes,
  getnotesbyid,
  post,
  put,
  deletee,
} from "../controllers/note.js"
const router = express.Router();
import requireAuth from "../middlewares/requireAuth.js";

router.use(requireAuth);
router.route("/").get(getnotes).post(post);
router.route("/:id").get(getnotesbyid).put(put).delete(deletee);

export default router;

