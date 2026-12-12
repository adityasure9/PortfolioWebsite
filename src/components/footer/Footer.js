import React, {useContext} from "react";
import "./Footer.scss";
import {greeting} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Footer() {
  const {isDark} = useContext(StyleContext);
  return (
    <footer className={isDark ? "footer-div dark-mode" : "footer-div"}>
      <p className="footer-text">
        &copy; {new Date().getFullYear()} {greeting.username}
      </p>
    </footer>
  );
}
