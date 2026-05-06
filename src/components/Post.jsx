import React, { useEffect } from "react";
import useUserStore from "../store/useUserStore";
import { useShallow } from "zustand/react/shallow";

const Post = () => {
  const { post, loading, error, fetchPost } = useUserStore(
    useShallow((state) => ({
      post: state.post,
      loading: state.loading,
      error: state.error,
      fetchPost: state.fetchPost,
    })),
  );

  console.log(post);

  useEffect(() => {
    fetchPost();
  }, [fetchPost]);

  if (loading) <h1>Loading...</h1>;
  if (error) <h1>Something wrong...</h1>;
  return (
    <div>
      <h3>Posts</h3>
      {post.slice(0, 10).map((post) => {
        return (
          <div key={post.id}>
            <h4>{post.body}</h4>
            <p>{post.title}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Post;
