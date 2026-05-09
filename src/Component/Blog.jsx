import React from "react";
import { useNavigate } from "react-router-dom";

const blogData = [
  {
    date: "12",
    month: "April",
    year: "2019",
    image: "/image-1/image_1.jpg",
    title: "Top Investment Properties You Can't Miss",
    description:
      "Real estate has long been considered one of the most stable and rewarding investment.",
    author: "Admin",
    comments: 3,
  },
  {
    date: "13",
    month: "April",
    year: "2019",
    image: "/image-1/image_2.jpg",
    title: "Why Lead Generation is Key for Business Growth",
    description:
      "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    author: "Admin",
    comments: 3,
  },
  {
    date: "14",
    month: "April",
    year: "2019",
    image: "/image-1/image_3.jpg",
    title: "Why Lead Generation is Key for Business Growth",
    description:
      "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    author: "Admin",
    comments: 3,
  },
  {
    date: "15",
    month: "April",
    year: "2019",
    image: "/image-1/image_4.jpg",
    title: "Why Lead Generation is Key for Business Growth",
    description:
      "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    author: "Admin",
    comments: 3,
  },
  {
    date: "16",
    month: "April",
    year: "2019",
    image: "/image-1/image_5.jpg",
    title: "Why Lead Generation is Key for Business Growth",
    description:
      "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    author: "Admin",
    comments: 3,
  },
  {
    date: "17",
    month: "April",
    year: "2019",
    image: "/image-1/image_6.jpg",
    title: "Why Lead Generation is Key for Business Growth",
    description:
      "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    author: "Admin",
    comments: 3,
  },
];

const BlogCard = ({ blog }) => {
  const navigate = useNavigate();

  const handlereadmore = () => {
    navigate("/blogpost");
  };

  return (
    <div className="card">
      <div className="imageContainer">
        <img src={blog.image} alt={blog.title} className="image" />
        <div className="dateBox">
          <div className="date">{blog.date}</div>
          <div className="monthYear">
            <span>{blog.year}</span>
            <br />
            <span>{blog.month.toLowerCase()}</span>
          </div>
        </div>
      </div>
      <h3 className="blogtitle">{blog.title}</h3>
      <p className="desc">{blog.description}</p>
      <div className="cardFooter">
        <button onClick={handlereadmore} className="button">
          Read More →
        </button>
        <p className="footerrange">
          {blog.author} &nbsp; 💬 {blog.comments}
        </p>
      </div>
    </div>
  );
};

const Blog = () => {
  return (
    <>
      <style>{`
        .container {
          padding: 40px;
          font-family: Arial, sans-serif;
          text-align: center;
          margin: 0 auto;
          max-width: 1260px;
        }

        .header {
          font-size: 40px;
          margin-bottom: 30px;
          margin-top: 40px;
        }

        .subheading {
          color: #888;
          font-size: 16px;
          margin-bottom: 60px;
          line-height: 1.7;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          justify-content: center;
        }

        .card {
          background: #fff;
          padding: 20px;
          border-radius: 10px;
          text-align: left;
          
          transition: transform 0.3s;
        }
        .card:hover {
          transform: translateY(-5px);
        }

        .imageContainer {
          position: relative;
        }
        .image {
          width: 100%;
          height: 250px;
          object-fit: cover;
          border-radius: 8px;
        }

        .dateBox {
          position: absolute;
          top: 10px;
          left: 10px;
          background: rgba(0,0,0,0.5);
          padding: 5px 8px;
          border-radius: 5px;
          font-size: 12px;
          text-align: center;
          color: white;
        }
        .date {
          font-weight: bold;
          font-size: 26px;
        }
        .monthYear {
          font-size: 12px;
          text-transform: capitalize;
        }

        .blogtitle {
          font-size: 24px;
          font-weight: 400;
          margin-top: 12px;
          margin-bottom:14px;
        }
        .desc {
          font-size: 19px;
         color: rgb(153, 153, 153);
          
          line-height: 1.4;
        }

        .button {
          padding: 8px 12px;
          background-color: #4169e1;
          color: #fff;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }

        .cardFooter {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 12px;
        }

        .footerrange {
          font-size: 12px;
          color: #999;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .header {
            font-size: 32px;
          }
          .subheading {
            font-size: 14px;
          }
          .image {
            height: 200px;
          }
        }

        @media (max-width: 480px) {
          .container {
            padding: 20px;
          }
          .header {
            font-size: 26px;
          }
          .desc {
            font-size: 14px;
          }
        }
      `}</style>

      <div className="container">
        <h2 className="header">Our Blog</h2>
        <p className="subheading">
          Far far away, behind the word mountains, far from the countries Vokalia
          and <br />
          Consonantia
        </p>

        <div className="grid">
          {blogData.map((blog, index) => (
            <BlogCard blog={blog}  key={index}/>
          ))}
        </div>
      </div>
    </>
  );
};

export default Blog;


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// const BlogCard = ({ blog }) => {
//   const navigate = useNavigate();

//   const handleReadMore = () => {
//     navigate("/blogpost", { state: blog });
//   };

//   // ---- LIMIT TO 100 WORDS ----
// const formatDescription = (text) => {
//   if (!text) return "";

//   const cleanText = text.replace(/\s+/g, " ").trim();
//   const words = cleanText.split(" ");

//   return words.length > 20
//     ? words.slice(0, 20).join(" ") + "..."
//     : cleanText;
// };



//   return (
//     <div className="card">
//       <div className="imageContainer">
//                 <img
//                 src={blog.image}
//                 alt={blog.name}
//                 className="image"
//               />


//         <div className="dateBox">
//           <div className="date">{blog.date}</div>
//           <div className="monthYear">
//             <span>{blog.year}</span>
//             <br />
//             <span>{blog.month?.toLowerCase()}</span>
//           </div>
//         </div>
//       </div>

//       <h3 className="blogtitle">{blog.name}</h3>

//       <p className="desc">{formatDescription(blog.description)}</p>

//       <div className="cardFooter">
//         <button onClick={handleReadMore} className="button">
//           Read More →
//         </button>
//         <p className="footerrange">
//           {blog.author} &nbsp; 💬 {blog.comments}
//         </p>
//       </div>
//     </div>
//   );
// };

// const Blog = () => {
//   const [blogData, setBlogData] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:5000/api/blogs")
//       .then((res) => res.json())
//       .then((data) => {
//   const formatted = data.map((item) => ({
//     ...item,
//    image: item.images?.[0]
//   ? `http://localhost:5000/${item.images[0].replace(/^\/+/, "")}`
//   : "",

//   }));
//   setBlogData(formatted);
// })

//       .catch((err) => console.log(err));
//   }, []);

//   return (
//     <>
//       {/* --- CSS Styling -- All Same, Kept As Is --- */}
//       <style>{`
//          .container {
//            padding: 40px;
//            font-family: Arial, sans-serif;
//            text-align: center;
//            margin: 0 auto;
//            max-width: 1260px;
//          }

//          .header { font-size: 40px; margin-bottom: 30px; margin-top: 40px; }
//          .subheading { color: #888; font-size: 16px; margin-bottom: 60px; }
//          .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }

//          .card {
//            background: #fff;
//            padding: 20px;
//            border-radius: 10px;
//            text-align: left;
//            transition: transform 0.3s;
//          }
//          .card:hover { transform: translateY(-5px); }

//          .imageContainer { position: relative; }
//          .image {
//            width: 100%; height: 250px; object-fit: cover; border-radius: 8px;
//          }

//          .dateBox {
//            position: absolute; top: 10px; left: 10px;
//            background: rgba(0,0,0,0.5);
//            padding: 5px 8px; border-radius: 5px;
//            font-size: 12px; text-align: center; color: white;
//          }

//          .blogtitle { font-size: 24px; margin: 12px 0; }

//          .desc { font-size: 19px; color: rgb(153, 153, 153); line-height: 1.4; }

//          .button {
//            padding: 8px 12px;
//            background-color: #4169e1;
//            color: #fff;
//            border: none;
//            border-radius: 4px;
//            cursor: pointer;
//          }

//          .cardFooter {
//            display: flex;
//            justify-content: space-between;
//            align-items: center;
//            margin-top: 12px;
//          }

//          @media (max-width: 768px) { .image { height: 200px; } }
//        `}</style>

//       <div className="container">
//         <h2 className="header">Our Blog</h2>
//         <p className="subheading">
//           Far far away, behind the word mountains, far from the countries Vokalia and Consonantia
//         </p>

//         <div className="grid">
//           {blogData.length > 0 ? (
//             blogData.map((blog, index) => <BlogCard blog={blog} key={index} />)
//           ) : (
//             <p>Loading...</p>
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Blog;
