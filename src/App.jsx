import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoveQuestion from "./LoveQuestion";
import SuccessPage from "./SuccessPage";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoveQuestion />} />
        <Route path="/yes" element={<SuccessPage />} />
      </Routes>
    </Router>
  );
}

export default App;
