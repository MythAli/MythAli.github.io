/*
The code window that opens on top of the page to show the source file of a section
*/

// LIBRARY IMPORTS
import { useLayoutEffect, useRef } from "react";
import { LuX } from "react-icons/lu";

// COMPONENT IMPORTS
import Code from "./Code";

// CSS IMPORTS
import classes from "./CodeDialog.module.css";

// MAIN COMPONENT
const CodeDialog = ({ file, onClose }) => {
  // Hooks initialization
  const dialogRef = useRef();

  // Open as a modal, so the browser handles the Escape key and keeps the focus inside the window
  //    (useLayoutEffect cleans up before the window is removed, so the focus can still be returned)
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();

    return () => dialog.close(); // Returns the focus to the button that opened the window
  }, []);

  // For closing the window when the user clicks on the dim background
  const backgroundClickHandler = (event) => {
    // The content covers the whole dialog, so only background clicks land on the dialog itself
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  // For closing the window with the Escape key
  const cancelHandler = (event) => {
    event.preventDefault(); // Let React remove the window, instead of the browser hiding it
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={classes.dialog}
      aria-label={`Source code of ${file}`}
      onClick={backgroundClickHandler}
      onCancel={cancelHandler}
    >
      <div className={classes.content}>
        <Code file={file}>
          <button onClick={onClose} aria-label="Close">
            <LuX size={22} />
          </button>
        </Code>
      </div>
    </dialog>
  );
};

export default CodeDialog;
