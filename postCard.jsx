import React, { useState } from "react";

const PostCard = () => {
  const [post, setPost] = useState("");

  const handleSubmit = () => {
    alert("Post added: " + post);
    setPost("");
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>Create Post</h2>
      <textarea
        value={post}
        onChange={(e) => setPost(e.target.value)}
        placeholder="Write your post..."
      />
      <br />
      <button onClick={handleSubmit}>Add Post</button>
    </div>
  );
};

export default PostCard;