/*
The first section of the page:
  - The left side introduces Ali.
  - The right side displays the code of this same file.
*/

// COMPONENT IMPORTS
import Code from "./Code";

// HELPERS IMPORTS
import { profile } from "../data/profile";

// CSS IMPORTS
import classes from "./Hero.module.css";

// MAIN COMPONENT
const Hero = () => {
  return (
    <section className={classes.hero} id="top">
      {/* Introduction */}
      <div className={classes.intro}>
        <h1>{profile.name}</h1>
        <p className={classes.role}>{profile.role}</p>
        <p className={classes.about}>{profile.intro}</p>
        <div className={classes.actions}>
          <a href="#projects" className={classes.main_btn}>
            See projects
          </a>
          <a href="#contact" className={classes.second_btn}>
            Get in touch
          </a>
        </div>
      </div>

      {/* The code you are reading right now */}
      <div className={classes.source}>
        <Code file="Hero.jsx" />
      </div>
    </section>
  );
};

export default Hero;
