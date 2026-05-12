import { useContext, useEffect, useState } from "react";
import { fetchTopStories } from "../services/nytApi";
import { NewsContext } from "../context/NewsContext";
import CategorySection from "../components/CategorySection";
import "./Home.scss";

import hero from "../assets/logo.png";


export default function Home() {
  const { categories } = useContext(NewsContext);

  const [data, setData] = useState({});
  const [filteredData, setFilteredData] = useState({});
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data
  useEffect(() => {
    let isMounted = true;

    async function loadStories() {
      setLoading(true);
      setError(null);
      const results = {};

      try {
        const categoryEntries = Object.entries(categories).filter(
          ([, enabled]) => enabled
        );

        for (const [cat] of categoryEntries) {
          const res = await fetchTopStories(cat);
          results[cat] = res;
        }

        if (isMounted) {
          setData(results);
          setFilteredData(results);
        }
      } catch (err) {
        if (isMounted) {
          setError("Could not load news.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadStories();
    return () => (isMounted = false);
  }, [categories]);

  // Search filter
  useEffect(() => {
    if (!search) {
      setFilteredData(data);
      return;
    }

    const newData = {};

    Object.keys(data).forEach((cat) => {
      newData[cat] = data[cat]?.filter((article) =>
        article.title.toLowerCase().includes(search.toLowerCase())
      );
    });

    setFilteredData(newData);
  }, [search, data]);

  return (
    <div className="home">

      
      <div className="home-header">
        <img src={hero} alt="logo" />
        <h1>Newsify</h1>
      </div>

      
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search news"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p>Loading news…</p>}
      {error && <p className="error">{error}</p>}

      {!loading &&
        !error &&
        Object.keys(categories).map(
          (cat) =>
            categories[cat] && (
              <CategorySection
                key={cat}
                title={cat}
                articles={filteredData[cat]}
              />
            )
        )}
    </div>
  );
}