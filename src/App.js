import { useState } from "react";
import CorrectedText from "./components/CorrectedText";

function App() {
  const [inputText, setInputText] = useState("");

  const corrections = {
    teh: "the",
    recieve: "receive",
    adress: "address",
    wierd: "weird",
    thier: "their"
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📝 AutoCorrect App</h2>
      <input
        type="text"
        placeholder="Type something..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        style={{ width: "100%", padding: "10px", fontSize: "16px" }}
      />
      <CorrectedText text={inputText} corrections={corrections} />
    </div>
  );
}

export default App;
