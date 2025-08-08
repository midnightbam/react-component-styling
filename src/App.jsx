import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button bgColor="#074EE8" />
        
        <Button bgColor='#07A4E8' />
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert color="#F9C8C8" image="./src/assets/frown.png" text="This is error alert box" title="Error" />
        <Alert color="#F9D9C8" image="./src/assets/alert-triangle.png" text="This is warning alert box" title="Warning"/>
        <Alert color="#F9EBC8" image="./src/assets/alert-circle.png" text="This is info alert box" title="Info"/>
        <Alert color="#CEF7CD" image="./src/assets/check-circle.png" text="This is success alert box" title="success"/>
      </div>
    </div>
  );
}

export default App;
