/*
Displays the code of one of the site's own components, styled like a VS Code window. Anything
  placed inside this component shows at the end of the title bar.
*/

// LIBRARY IMPORTS
import { FaReact } from "react-icons/fa";

// HELPERS IMPORTS
import { getCode } from "../utils/helpers";

// CSS IMPORTS
import classes from "./Code.module.css";

// MAIN COMPONENT
const Code = ({ file, children }) => {
  return (
    <div className={classes.editor}>
      {/* Title Bar */}
      <div className={classes.title_bar}>
        <p className={classes.tab}>
          <FaReact className={classes.icon} size={18} /> {file}
        </p>
        <p className={classes.note}>Code for this section</p>
        {children}
      </div>

      {/* The HTML is safe to insert, since it is made from the site's own files while building */}
      <pre
        className={classes.code}
        tabIndex={0} // Allows keyboard users to scroll the code using the arrow keys
        aria-label={`Code of ${file}`}
        dangerouslySetInnerHTML={{ __html: getCode(file) }}
      />
    </div>
  );
};

export default Code;
