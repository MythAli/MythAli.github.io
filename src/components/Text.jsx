/*
Displays a text from the profile data, and outlines it if it is still a [placeholder]
*/

// HELPERS IMPORTS
import { isPlaceholder } from "../utils/helpers";

// MAIN COMPONENT
const Text = ({ children }) => {
  if (!isPlaceholder(children)) return children;

  return <span className="placeholder">{children.slice(1, -1)}</span>; // Remove the brackets
};

export default Text;
