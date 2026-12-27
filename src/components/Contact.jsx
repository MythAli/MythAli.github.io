/*
The Contact section at the bottom of the page
*/

// HELPERS IMPORTS
import { profile } from "../data/profile";

// CSS IMPORTS
import classes from "./Contact.module.css";

// MAIN COMPONENT
const Contact = () => {
  return (
    <footer id="contact" className={classes.contact}>
      <h2>Get in touch</h2>
      <ul>
        {profile.links.map(({ label, url }) => (
          <li key={label}>
            {/* If the url is not filled in yet, show the label as a placeholder */}
            {url ? (
              <a href={url}>{label}</a>
            ) : (
              <span className="placeholder">{label}</span>
            )}
          </li>
        ))}
      </ul>
    </footer>
  );
};

export default Contact;
