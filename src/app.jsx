import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import Information from "./Information";
import HowItWorks from "./HowItWorks";
import Feature from "./Feature";

function App() {
  return (
    <BrowserRouter>

      <nav>
        <Link to="/">Home</Link> |
        <Link to="/information"> Information</Link> |
        <Link to="/howitworks"> How It Works</Link> |
        <Link to="/feature"> Feature</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/information" element={<Information />} />
        <Route path="/howitworks" element={<HowItWorks />} />
        <Route path="/feature" element={<Feature />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;