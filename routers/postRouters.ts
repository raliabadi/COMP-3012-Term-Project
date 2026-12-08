// @ts-nocheck
import express from "express";
import * as database from "../controller/postController";
import type { TUser } from "../fake-db";
const router = express.Router();
import { ensureAuthenticated } from "../middleware/checkAuth";

//==================================================
// Displays a list of posts with a limit of 20
router.get("/", async (req, res) => {
  const posts = await database.getPosts(20);
  const user: TUser = await req.user;
  const users = await database.getUsers();
  res.render("posts", { posts, users, user });
});

//==================================================
// Displays the form to create a new post
router.get("/create", ensureAuthenticated, (req, res) => {
  res.render("createPosts");
});

//==================================================
// Creates a new post with the provided title, link, description, and subgroup for the authenticated user
router.post("/create", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO - Done
  const { title, description, link, subgroup } = req.body;
  const user: TUser = await req.user;
  const createdPost = await database.addPost(title, link, user.id, description, subgroup);
  res.redirect(`/posts/show/${createdPost.id}`);
});

//==================================================
// Displays an individual post with its details
router.get("/show/:postid", async (req, res) => {
  // ⭐ TODO - Done
  const user: TUser = await req.user;
  const post = await database.getPost(req.params.postid);
  const users = await database.getUsers();
  res.render("individualPost", { post, users, user: user });
});

//==================================================
// Displays the form to edit an existing post
router.get("/edit/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO - Done
  // Only load the page if the logged-in user is the creator of the post
  const post = await database.getPost(req.params.postid);
  const user: TUser = await req.user;
  if (post.creator.id !== user.id) {
    return res.status(403).send("Forbidden");
  }
  res.render("editPost", { post, user });
});

//==================================================
// Updates an existing post with the provided title, link, description, and subgroup
router.post("/edit/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO - Done
  const { title, link, description, subgroup } = req.body;
  const postid = req.params.postid;
  await database.editPost(postid, title, link, description, subgroup);
  res.redirect(`/posts/show/${postid}`);
});

//==================================================
// Displays the confirmation page to delete a post
router.get("/deleteconfirm/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO - Done
  // Only load the page if the logged-in user is the creator of the post
  const post = await database.getPost(req.params.postid);
  const user: TUser = await req.user;
  if (post.creator.id !== user.id) {
    return res.status(403).send("Forbidden");
  }

  const users = await database.getUsers();
  res.render("deletePost", { post, users, user });
});

//==================================================
// Deletes the specified post for the authenticated user
router.post("/delete/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO - Done
  const postid = req.params.postid;
  await database.deletePost(postid);
  res.redirect("/posts");
});

//==================================================
// Updates an existing post with the new vote and updates the vote total accordingly
// Value of vote is expected to be -1 or 1 coming in as the following: "/posts/vote/<%= post.id %>?value=-1" or "/posts/vote/<%= post.id %>?value=1"
router.post("/vote/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO - Done
  // await database.debug();
  const { value } = await req.query;
  const user: TUser = await req.user;
  // Convert postid to an integer if necessary (currently it's a string from req.params)
  const postid = parseInt(await req.params.postid, 10);
  const voteValue = parseInt(value as string, 10);
  await database.addVoteToPost(user.id, postid, voteValue);
  // await database.debug();
  // console.log("value", voteValue);
  // console.log("user", user);
  // console.log("postid", postid);
  res.redirect(`/posts/show/${postid}`);
});

//==================================================
// Creates a new comment for the specified post by the authenticated user
router.post(
  "/comment-create/:postid",
  ensureAuthenticated,
  async (req, res) => {
    // ⭐ TODO - Done
    const { content } = req.body;
    const user: TUser = await req.user;
    const postid = req.params.postid;
    await database.addComment(postid, user.id, content);
    res.redirect(`/posts/show/${postid}`);
  }
);

//==================================================
export default router;
