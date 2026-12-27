/*
The Header component that stays at the top of the page, with links to every section
*/

// HELPERS IMPORTS
import { profile } from "../data/profile";

// CSS IMPORTS
import classes from "./Header.module.css";

// MAIN COMPONENT
const Header = () => {
  return (
    <header className={classes.header}>
      <a href="#top" className={classes.name}>
        {profile.name}
      </a>
      <nav className={classes.nav}>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
};

export default Header;
