import "./App.css";
import { Button } from "./components/Button";
import { Alert } from "./components/Alert";
import Frown from './assets/frown.svg';
import AlertTriangle from './assets/alert-triangle.svg';
import AlertCircle from './assets/alert-circle.svg';
import CheckCircle from './assets/check-circle.svg';

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button spanText="Primary" color="#074EE8" />
        <Button spanText="Secondary" color="#07A4E8" />
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert svg={Frown} color="#F9C8C8" text="This is error alert box" />
        <Alert svg={AlertTriangle} color="#F9D9C8" text="This is warning alert box" />
        <Alert svg={AlertCircle} color="#F9EBC8" text="This is info alert box" />
        <Alert svg={CheckCircle} color="#CEF7CD" text="This is success alert box" />
      </div>
    </div>
  );
}

export default App;
