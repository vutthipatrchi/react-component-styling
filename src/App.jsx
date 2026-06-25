import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <Button variant="primary" text="Large"/>
        <Button variant="secondary" text="Large" />
      </div>
      <hr />
      <div className="alert-components-section">
        <Alert variant="error" text="This is error alert box" />
        <Alert variant="warning" text="This is warning alert box" />
        <Alert variant="info" text="This is info alert box" />
        <Alert variant="success" text="This is success alert box" />
      </div>
    </div>
  );
}

export default App;
