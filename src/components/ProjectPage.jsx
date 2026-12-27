/*
The page that takes a closer look at one project. Its text and images come from the project's
  "page" in the profile data.
*/

// LIBRARY IMPORTS
import { LuArrowLeft } from "react-icons/lu";

// COMPONENT IMPORTS
import Text from "./Text";
import ProjectLinks from "./ProjectLinks";

// CSS IMPORTS
import classes from "./ProjectPage.module.css";

// Displays an image with its caption
const Figure = ({ src, alt, caption }) => {
  return (
    <figure className={classes.figure}>
      <img src={src} alt={alt} />
      <figcaption>
        <Text>{caption}</Text>
      </figcaption>
    </figure>
  );
};

// MAIN COMPONENT
const ProjectPage = ({ project }) => {
  const { name, context, summary, tools, page } = project;

  return (
    <article className={classes.page}>
      {/* Introduction */}
      <header className={classes.intro}>
        <a href="#projects" className={classes.back}>
          <LuArrowLeft /> All projects
        </a>
        <h1>{name}</h1>
        <p className={classes.context}>{context}</p>
        <p className={classes.summary}>{summary}</p>
        <ul className={classes.tools} aria-label="Tools used">
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <ProjectLinks project={project} showPageLink={false} />
      </header>

      {page.image && <Figure {...page.image} />}

      {/* What Ali built, apart from the rest of the team */}
      <section className={classes.my_part}>
        <h2>My part</h2>
        <p>
          <Text>{page.myPart}</Text>
        </p>
      </section>

      {/* The rest of the story. A section can have a text, a list, and images */}
      {page.sections.map(({ title, text, items, isOrdered, images }) => {
        const List = isOrdered ? "ol" : "ul"; // Steps get numbers

        return (
          <section key={title} className={classes.section}>
            <h2>{title}</h2>
            <div>
              {text && (
                <p>
                  <Text>{text}</Text>
                </p>
              )}
              {items && (
                <List>
                  {items.map((item) => (
                    <li key={item.name}>
                      <strong>{item.name}</strong>
                      <Text>{item.text}</Text>
                    </li>
                  ))}
                </List>
              )}
            </div>
            {images && (
              <div className={classes.images}>
                {images.map((image) => (
                  <Figure key={image.src} {...image} />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </article>
  );
};

export default ProjectPage;
