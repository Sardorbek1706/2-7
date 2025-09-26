
const posts = require("../../../data/posts");
let postsData = [...posts];

const getAllPosts = (req, res) => {
  res.status(200).json(postsData);
};

const getPostById = (req, res) => {
  const id = parseInt(req.params.id);
  const post = postsData.find(p => p.id === id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.status(200).json(post);
};

const createPost = (req, res) => {
  const { title, content, category, tags } = req.body;
  if (!title || !content) return res.status(400).json({ error: "Title and content required" });
  const newPost = {
    id: postsData.length ? postsData[postsData.length - 1].id + 1 : 1,
    title,
    content,
    category: category || "",
    tags: tags || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  postsData.push(newPost);
  res.status(201).json(newPost);
};

const updatePost = (req, res) => {
  const id = parseInt(req.params.id);
  const postIndex = postsData.findIndex(p => p.id === id);
  if (postIndex === -1) return res.status(404).json({ error: "Post not found" });
  const { title, content, category, tags } = req.body;
  postsData[postIndex] = {
    ...postsData[postIndex],
    title: title || postsData[postIndex].title,
    content: content || postsData[postIndex].content,
    category: category || postsData[postIndex].category,
    tags: tags || postsData[postIndex].tags,
    updatedAt: new Date().toISOString()
  };
  res.status(200).json(postsData[postIndex]);
};

const deletePost = (req, res) => {
  const id = parseInt(req.params.id);
  const postIndex = postsData.findIndex(p => p.id === id);
  if (postIndex === -1) return res.status(404).json({ error: "Post not found" });
  const deleted = postsData.splice(postIndex, 1);
  res.status(200).json({ message: "Post deleted", post: deleted[0] });
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
