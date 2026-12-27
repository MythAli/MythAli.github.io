/*
The About section, that tells Ali's story from the profile data. The first paragraph shows larger
  than the rest.
*/

// COMPONENT IMPORTS
import Section from "./Section";
import Text from "./Text";

// HELPERS IMPORTS
import { about } from "../data/profile";

// CSS IMPORTS
import classes from "./About.module.css";

// MAIN COMPONENT
const About = ({ onViewCode }) => {
  const [opening, ...story] = about;

  return (
    <Section
      id="about"
      title="About me"
      file="About.jsx"
      onViewCode={onViewCode}
    >
      <div className={classes.about}>
        <p className={classes.opening}>
          <Text>{opening}</Text>
        </p>
        <div className={classes.story}>
          {story.map((paragraph) => (
            <p key={paragraph}>
              <Text>{paragraph}</Text>
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default About;
