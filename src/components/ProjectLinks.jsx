/*
The links of a project: Its own page on this site, its live version, and its code.
  Any link that the project doesn't have is left out.
*/

// LIBRARY IMPORTS
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";

// CSS IMPORTS
import classes from "./ProjectLinks.module.css";

// MAIN COMPONENT
const ProjectLinks = ({ project, showPageLink = true }) => {
  const { id, page, url, urlLabel, urlNote, codeUrl } = project;

  return (
    <div className={classes.links}>
      {page && showPageLink && (
        <a href={`#/${id}`} className={classes.main_link}>
          Take a closer look <LuArrowRight />
        </a>
      )}
      {url && (
        <a href={url} target="_blank" className={classes.main_link}>
          {urlLabel ?? "Open the live site"} <LuArrowUpRight />
        </a>
      )}
      {codeUrl && (
        <a href={codeUrl} target="_blank">
          Code on GitHub <LuArrowUpRight />
        </a>
      )}
      {url && urlNote && <p>{urlNote}</p>}
    </div>
  );
};

export default ProjectLinks;
