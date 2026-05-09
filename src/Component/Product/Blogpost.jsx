import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const BlogPost = () => {
  const navigate = useNavigate();
  const { state: blog } = useLocation();

  // If page is refreshed and no data found, redirect back
  if (!blog) {
    return (
      <div style={{ padding: "40px", textAlign: "center",}}>
        <h2>Blog Not Found</h2>
        <button 
          style={{ padding: "10px 20px", marginTop: "20px", cursor: "pointer" }}
          onClick={() => navigate("/blog")}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <>
      <style>{`
        .blogPostContainer {
          max-width: 900px;
          margintop:500px;
          padding: 200px 100px;
          font-family: Arial, sans-serif;
        }

        .blogImage {
          width: 100%;
          height: 400px;
          object-fit: cover;
          border-radius: 10px;
        }

        .blogTitle {
          font-size: 36px;
          margin-top: 20px;
          font-weight: bold;
        }

        .blogInfo {
          color: #777;
          margin-top: 10px;
          font-size: 14px;
        }

        .blogDescription {
          margin-top: 30px;
          line-height: 1.8;
          font-size: 18px;
          color: #444;
          white-space: pre-line;
        }

        .backBtn {
          margin-top: 40px;
          padding: 10px 20px;
          background: royalblue;
          border-radius: 6px;
          color: white;
          border: none;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .blogTitle {
            font-size: 28px;
          }
          .blogImage {
            height: 250px;
          }
        }
      `}</style>

      <div className="blogPostContainer">
        <img src={blog.image} alt={blog.title} className="blogImage" />

        <h1 className="blogTitle">{blog.title}</h1>

        <div className="blogInfo">
          {blog.author} • {blog.date} {blog.month} {blog.year} • 💬 {blog.comments}
        </div>

        <p className="blogDescription">{blog.fullDescription || blog.description}</p>

        <button onClick={() => navigate(-1)} className="backBtn">
          ← Back to Blog List
        </button>
      </div>
    </>
  );
};

export default BlogPost;
