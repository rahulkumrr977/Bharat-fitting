import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SunriseName from "./Sunrise";
import HomePage from "./Home";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SunriseName />} />
        <Route path="/home" element={<HomePage />} />
      </Routes>
    </Router>
  );
}
