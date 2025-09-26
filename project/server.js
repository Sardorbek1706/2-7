const express = require("express");
const app = express();
const postsRoutes = require("../src/routes/posts");

app.use(express.json());
app.use("/posts", postsRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
