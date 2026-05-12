import { useContext } from "react";
import { NewsContext } from "../context/NewsContext";
import { ThemeContext } from "../context/ThemeContext";
import "./Settings.css";

import hero from "../assets/logo.png";

export default function Settings() {
  const { categories, setCategories } = useContext(NewsContext);
  const { dark, setDark } = useContext(ThemeContext);

  const toggleCategory = (cat) => {
    setCategories({ ...categories, [cat]: !categories[cat] });
  };

  return (
    <div className="settings">

      
      <div className="settings-header">
        <img src={hero} alt="logo" />
        <h1>Newsify</h1>
      </div>

      
      <h2 className="settings-title">Settings</h2>
      <p className="settings-subtitle">Categories</p>

      
      <div className="settings-list">
        {Object.keys(categories).map((cat) => (
          <div key={cat} className="settings-row">
            
            <div className="settings-left">
              <img src={hero} alt="logo" />
              <span>{cat.toUpperCase()}</span>
            </div>

            
            <label className="switch">
              <input
                type="checkbox"
                checked={categories[cat]}
                onChange={() => toggleCategory(cat)}
              />
              <span className="slider"></span>
            </label>

          </div>
        ))}
      </div>

      
      <button
        className="dark-btn"
        onClick={() => setDark(!dark)}
      >
        Toggle dark mode
      </button>

      <p className="version">Version 4.8.15.16.23.42</p>

    </div>
  );
}