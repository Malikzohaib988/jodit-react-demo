import React, { useRef, useState } from "react";
import JoditEditor from "jodit-react";

function App() {
  const editor = useRef(null);
  const [content, setContent] = useState("<p>Hello, start typing...</p>");

  const handleSave = () => {
    console.log("Content:", content);
    alert("Check console for editor content!");
  };

  return (
    <div style={{ width: "80%", margin: "20px auto" }}>
      <h2>Jodit React Editor Example</h2>
      <JoditEditor
        ref={editor}
        value={content}
        tabIndex={1} // tabIndex of textarea
        onBlur={(newContent) => setContent(newContent)} // preferred over onChange
        onChange={(newContent) => {}}
      />
      <button
        onClick={handleSave}
        style={{ marginTop: "10px", padding: "10px 20px", fontSize: "16px" }}
      >
        Save
      </button>
    </div>
  );
}

export default App;
