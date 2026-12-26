import React, {useContext} from "react";
import "./Footer.scss";
import {greeting} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";
import {Egg} from "../easterEggs/EasterEggs";

export default function Footer() {
  const {isDark} = useContext(StyleContext);
  return (
    <footer className={isDark ? "footer-div dark-mode" : "footer-div"}>
      <Egg />
      <p className="footer-text">Two things are hidden on this page</p>
      <p className="footer-text">
        &copy; {new Date().getFullYear()} {greeting.username}
      </p>
    </footer>
  );
}
