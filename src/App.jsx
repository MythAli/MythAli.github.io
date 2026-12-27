/*
The root of the site. It shows either the home page, which stacks every section in order, or the
  page of a single project. The address decides which one: "#/gardensense" opens that project's
  page, and anything else is the home page. It also holds the code window that any section can open
  to show its own source file.
*/

// LIBRARY IMPORTS
import { useEffect, useLayoutEffect, useState, Fragment } from "react";

// COMPONENT IMPORTS
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import CodeDialog from "./components/CodeDialog";
import ProjectPage from "./components/ProjectPage";

// HELPERS IMPORTS
import { profile, projects } from "./data/profile";

const HOME_TITLE = document.title; // The title from "index.html"

// MAIN COMPONENT
const App = () => {
  // States initialization
  const [openFile, setOpenFile] = useState(null); // The file name shown in the code window (null = closed)
  const [hash, setHash] = useState(window.location.hash); // The part of the address after the "#"

  // Find the project in the address, if it has a page
  const project = projects.find(({ id, page }) => page && hash === `#/${id}`);
  const projectId = project?.id;

  // Follow the address when a link or the browser's back button changes it
  useEffect(() => {
    const hashHandler = () => setHash(window.location.hash);
    window.addEventListener("hashchange", hashHandler);

    return () => window.removeEventListener("hashchange", hashHandler);
  }, []);

  // When moving between the home page and a project's page, set the title and the scroll position
  useLayoutEffect(() => {
    document.title = project ? `${project.name}, ${profile.name}` : HOME_TITLE;

    // A project's page opens at the top, and the home page at the section in the address
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [projectId]);

  // For closing the code window
  const closeHandler = () => {
    setOpenFile(null);
  };

  return (
    <Fragment>
      <Header />
      <main>
        {project ? (
          <ProjectPage project={project} />
        ) : (
          <Fragment>
            <Hero />
            <Projects onViewCode={setOpenFile} />
            <About onViewCode={setOpenFile} />
            <Experience onViewCode={setOpenFile} />
            <Skills onViewCode={setOpenFile} />
          </Fragment>
        )}
      </main>
      <Contact />

      {/* The code window only shows when a section's "View code" button is pressed */}
      {openFile && <CodeDialog file={openFile} onClose={closeHandler} />}
    </Fragment>
  );
};

export default App;
