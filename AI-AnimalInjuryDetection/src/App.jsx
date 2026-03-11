import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import ImageUpload from "./pages/ImageUpload";
import VideoUpload from "./pages/VideoUpload";
import LiveCamera from "./pages/LiveCamera";
import Alerts from "./pages/Alerts";
import FlaskError from "./pages/FlaskError";

function App() {
  const flaskError =
    typeof window !== "undefined" && Object.prototype.hasOwnProperty.call(window, "__FLASK_ERROR__")
      ? window.__FLASK_ERROR__
      : null;

  if (flaskError) {
    return <FlaskError message={flaskError} />;
  }

  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/image-upload" element={<ImageUpload />} />
        <Route path="/video-upload" element={<VideoUpload />} />
        <Route path="/live-camera" element={<LiveCamera />} />
        <Route path="/alerts" element={<Alerts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
