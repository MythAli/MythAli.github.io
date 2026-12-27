/*
The Projects section, that lists every project from the profile data
*/

// COMPONENT IMPORTS
import Section from "./Section";
import Project from "./Project";

// HELPERS IMPORTS
import { projects } from "../data/profile";

// MAIN COMPONENT
const Projects = ({ onViewCode }) => {
  return (
    <Section
      id="projects"
      title="Projects"
      file="Project.jsx" // This file only loops over the projects, so show the one that draws them
      onViewCode={onViewCode}
    >
      {projects.map((project) => (
        <Project key={project.id} project={project} />
      ))}
    </Section>
  );
};

export default Projects;
