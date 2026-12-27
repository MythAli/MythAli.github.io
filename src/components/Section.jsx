/*
The wrapper used by every section under the introduction. It displays the section's title, and the
  button that opens the section's source code.
*/

// LIBRARY IMPORTS
import { LuCodeXml } from "react-icons/lu";

// CSS IMPORTS
import classes from "./Section.module.css";

// MAIN COMPONENT
const Section = ({ id, title, file, onViewCode, children }) => {
  return (
    <section id={id} className={classes.section}>
      <div className={classes.heading}>
        <h2>{title}</h2>
        <button
          onClick={() => onViewCode(file)}
          aria-label={`View code for ${title}`}
        >
          <LuCodeXml size={18} /> View code
        </button>
      </div>
      {children}
    </section>
  );
};

export default Section;
