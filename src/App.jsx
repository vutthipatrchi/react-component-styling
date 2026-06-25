import "./App.css";
import React from "react";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <div
          style={{
            marginTop: "40px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "40px" }}>
            <span style={{ width: "80px" }}>Primary</span>
            <Button variant="primary">Large</Button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "40px" }}>
            <span style={{ width: "80px" }}>Secondary</span>
            <Button variant="secondary">Large</Button>
          </div>
        </div>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert type="error" message="This is error alert box" />
        <Alert type="warning" message="This is warning alert box" />
        <Alert type="info" message="This is info alert box" />
        <Alert type="success" message="This is success alert box" />
      </div>
    </div>
  );
}

export default App;
