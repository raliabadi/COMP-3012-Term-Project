// const { ensureAuthenticated } = require("../middleware/checkAuth");
import express from "express";
import * as database from "../controller/postController";
import { TUser } from "../types";
const router = express.Router();
import { ensureAuthenticated } from "../middleware/checkAuth";

//==================================================
// Displays a list of all existing subs that have at least one post.
// Each sub should be a link to the appropriate `GET /subs/show/:subname`
// Sort subs alphabetically
router.get("/list", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO - Done
  const subgroups = await database.getSubs();
  subgroups.sort((a, b) => a.localeCompare(b));
  res.render("subs", { subs: subgroups });
});

//==================================================
// Displays a list of posts that match the specified subname.
router.get("/show/:subname", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO - Done
  const subname = await req.params.subname;
  const posts = await database.getPosts(20, subname);
  const user = await req.user;
  const users = await database.getUsers();
  res.render("sub", { posts, users, user, sub: subname });
});

//==================================================
export default router;
