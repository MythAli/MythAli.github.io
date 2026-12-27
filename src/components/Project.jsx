/*
Displays one project: What it is, what is interesting about it, and the tools behind it
*/

// COMPONENT IMPORTS
import Text from "./Text";
import ProjectLinks from "./ProjectLinks";

// CSS IMPORTS
import classes from "./Project.module.css";

// MAIN COMPONENT
const Project = ({ project }) => {
  const { name, summary, context, points, tools } = project;

  return (
    <article className={classes.project}>
      {/* Name and summary */}
      <div className={classes.about}>
        <h3>
          <Text>{name}</Text>
        </h3>
        <p className={classes.context}>
          <Text>{context}</Text>
        </p>
        <p className={classes.summary}>
          <Text>{summary}</Text>
        </p>
        <ProjectLinks project={project} />
      </div>

      {/* Details */}
      <div className={classes.details}>
        <ul className={classes.points}>
          {points.map((point) => (
            <li key={point}>
              <Text>{point}</Text>
            </li>
          ))}
        </ul>
        <ul className={classes.tools} aria-label="Tools used">
          {tools.map((tool) => (
            <li key={tool}>
              <Text>{tool}</Text>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default Project;
