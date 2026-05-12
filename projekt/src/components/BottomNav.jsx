import { NavLink } from "react-router-dom";
import "./BottomNav.scss";

import home from "../assets/home.png";
import homeactive from "../assets/home-active.png";
import archive from "../assets/archive.png";
import archiveactive from "../assets/archive-active.png";
import star from "../assets/star.png";
import staractive from "../assets/star-active.png";
import settings from "../assets/settings.png";
import settingsactive from "../assets/settings-active.png";

export default function BottomNav() {
  return (
    <div className="bottom-nav">

      <NavLink to="/" className="nav-item">
        {({ isActive }) => (
          <>
            <img
              src={isActive ? homeactive : home}
              alt="home"
            />
            <span className={isActive ? "active-text" : ""}>Home</span>
          </>
        )}
      </NavLink>

      <NavLink to="/archive" className="nav-item">
        {({ isActive }) => (
          <>
            <img
              src={isActive ? archiveactive : archive}
              alt="archive"
            />
            <span className={isActive ? "active-text" : ""}>Archive</span>
          </>
        )}
      </NavLink>

      <NavLink to="/popular" className="nav-item">
        {({ isActive }) => (
          <>
            <img
              src={isActive ? staractive : star}
              alt="popular"
            />
            <span className={isActive ? "active-text" : ""}>Popular</span>
          </>
        )}
      </NavLink>

      <NavLink to="/settings" className="nav-item">
        {({ isActive }) => (
          <>
            <img
              src={isActive ? settingsactive : settings}
              alt="settings"
            />
            <span className={isActive ? "active-text" : ""}>Settings</span>
          </>
        )}
      </NavLink>

    </div>
  );
}