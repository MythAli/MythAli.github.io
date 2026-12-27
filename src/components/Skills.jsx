/*
The Skills section, that lists the groups of tools from the profile data
*/

// COMPONENT IMPORTS
import Section from "./Section";

// HELPERS IMPORTS
import { skills } from "../data/profile";

// CSS IMPORTS
import classes from "./Skills.module.css";

// MAIN COMPONENT
const Skills = ({ onViewCode }) => {
  return (
    <Section
      id="skills"
      title="Skills"
      file="Skills.jsx"
      onViewCode={onViewCode}
    >
      <div className={classes.groups}>
        {skills.map(({ group, items }) => (
          <div key={group}>
            <h3>{group}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
