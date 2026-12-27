/*
The Experience section, that lists jobs and education from the profile data
*/

// COMPONENT IMPORTS
import Section from "./Section";
import Text from "./Text";

// HELPERS IMPORTS
import { experience, education } from "../data/profile";

// CSS IMPORTS
import classes from "./Experience.module.css";

// Displays one job or degree
const Entry = ({ title, place, dates, points }) => {
  return (
    <article className={classes.entry}>
      <p className={classes.dates}>
        <Text>{dates}</Text>
      </p>
      <div>
        <h3>
          <Text>{title}</Text>
        </h3>
        <p className={classes.place}>
          <Text>{place}</Text>
        </p>
        {/* Only show the list if there is something to say */}
        {points.length > 0 && (
          <ul>
            {points.map((point) => (
              <li key={point}>
                <Text>{point}</Text>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
};

// MAIN COMPONENT
const Experience = ({ onViewCode }) => {
  return (
    <Section
      id="experience"
      title="Experience"
      file="Experience.jsx"
      onViewCode={onViewCode}
    >
      {experience.map((job) => (
        <Entry key={job.id} {...job} />
      ))}

      <h3 className={classes.subtitle}>Education</h3>
      {education.map((degree) => (
        <Entry key={degree.id} {...degree} />
      ))}
    </Section>
  );
};

export default Experience;
