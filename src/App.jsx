import { useState, useCallback, useEffect } from "react";

function App() {
  const [length, setLength] = useState(10);
  const [randomString, setRandomString] = useState("");
  const [caseType, setCaseType] = useState("mixed");

  const generateString = useCallback(() => {
    let chars = "";

    if (caseType === "uppercase") {
      chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    } else if (caseType === "lowercase") {
      chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    } else {
      chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    }

    let result = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      result += chars[randomIndex];
    }

    setRandomString(result);
  }, [length, caseType]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Random String Generator</h1>

      <input
        type="number"
        value={length}
        min="1"
        max="50"
        onChange={(e) => setLength(Number(e.target.value))}
      />

      <br />
      <br />

      <select
        value={caseType}
        onChange={(e) => setCaseType(e.target.value)}
      >
        <option value="mixed">Mixed Case</option>
        <option value="uppercase">Uppercase</option>
        <option value="lowercase">Lowercase</option>
      </select>

      <br />
      <br />

      <button onClick={generateString}>Generate String</button>

      <h2>{randomString}</h2>
    </div>
  );
}

export default App;