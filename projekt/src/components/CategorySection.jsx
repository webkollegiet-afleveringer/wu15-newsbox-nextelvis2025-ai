import { useState, useContext } from "react";
import { motion } from "framer-motion";
import "./CategorySection.scss";
import hero from "../assets/logo.png";
import { NewsContext } from "../context/NewsContext";

import archive from "../assets/archive.png";

function getArticleImageUrl(article) {
  if (article.media?.length > 0) {
    const media = article.media[0];
    const metadata = media["media-metadata"] || media["media-metadata"];
    if (metadata?.length > 0) {
      return metadata[metadata.length - 1]?.url || metadata[0]?.url;
    }
  }

  if (article.multimedia?.length > 0) {
    return article.multimedia[0]?.url;
  }

  return null;
}

export default function CategorySection({ title, articles }) {
  const [open, setOpen] = useState(false);
  const { saveArticle } = useContext(NewsContext); // ✅ added

  return (
    <div className="category">
      <div className="category-header" onClick={() => setOpen(!open)}>
        <div className="category-left">
          <img className="logoimg" src={hero} alt="Newsify Logo" />
          <h2>{title.toUpperCase()}</h2>
        </div>

        <span className={`arrow ${open ? "open" : ""}`}>
          {open ? "⌄" : "›"}
        </span>
      </div>

      {open && (
        <div className="article-list">
          {articles?.length > 0 ? (
            articles.map((a) => {
              const imageUrl = getArticleImageUrl(a);

              return (
                <div key={a.url} className="swipe-container">
                  
                  {/* GREEN SAVE BACKGROUND */}
                  <div className="save-bg"><img
                                src={archive}
                                alt="archive"
                              /></div>

                  {/* SWIPE CARD */}
                  <motion.div
                    className="article-card"
                    drag="x"
                    dragConstraints={{ left: -120, right: 0 }}
                    onDragEnd={(e, info) => {
                      if (info.offset.x < -100) {
                        saveArticle(a); // ✅ save to archive
                      }
                    }}
                  >
                    <div className="image-placeholder">
                      {imageUrl ? (
                        <img src={imageUrl} alt={a.title || "Article image"} />
                      ) : null}
                    </div>

                    <div className="article-content">
                      <h3>{a.title}</h3>
                      <p>{a.abstract}</p>
                    </div>
                  </motion.div>

                </div>
              );
            })
          ) : (
            <p className="empty">No articles found yet.</p>
          )}
        </div>
      )}
    </div>
  );
}





// import { useState } from "react";

// export default function CategorySection({ title, articles }) {
//   const [open, setOpen] = useState(true);

//   return (
//     <div className="category">
//       <div className="category-header" onClick={() => setOpen(!open)}>
//         <h2>{title.toUpperCase()}</h2>
//         <span>{open ? "⌄" : "›"}</span>
//       </div>

//       {open && (
//         <div className="article-list">
//           {articles?.length > 0 ? (
//             articles.map((a) => (
//               <div key={a.url} className="article-card">
//                 <h3>{a.title}</h3>
//                 <p>{a.abstract}</p>
//                 {a.url && (
//                   <a href={a.url} target="_blank" rel="noreferrer">
//                     Read more
//                   </a>
//                 )}
//               </div>
//             ))
//           ) : (
//             <p>No articles found yet.</p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }