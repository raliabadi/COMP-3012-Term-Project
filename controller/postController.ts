import * as db from "../fake-db";

// Make calls to your db from this file!
async function debug() {
  return db.debug();
}

async function getUsers() {
  return db.getUsers();
}

async function getVotesTotalValue(postid: number) {
  return db.getVotesTotalValue(postid);
}

async function addVoteToPost(user_id: number, post_id: number, value: number) {
  return db.addVoteToPost(user_id, post_id, value);
}

async function getPosts(n = 5, sub: string | undefined = undefined) {
  return db.getPosts(n, sub);
}
async function addPost(title: string, link: string, creator: number, description: string, subgroup: string) {
  return db.addPost(title, link, creator, description, subgroup);
}

async function getPost(id: number) {
  return db.getPost(id);
}

async function editPost(id: number, title: string, link: string, description: string, subgroup: string) {
  const changes = { title, link, description, subgroup };
  return db.editPost(id, changes);
}

async function deletePost(id: number) {
  return db.deletePost(id);
}

async function getSubs() {
  return db.getSubs();
}

async function getSubByName(name: string) {
  return db.getSubByName(name);
}

// Adds a comment to a post with the specified post_id, creator (user), and content
async function addComment(postid: number, creator: number, content: string) {
  return db.addComment(postid, creator, content);
}

export { getUsers, getVotesTotalValue, addVoteToPost, getPosts, getPost, addPost, editPost, deletePost, getSubs, getSubByName, addComment, debug };
