import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/footer";
import Home from "./pages/home";
import Projects from "./pages/projects";
import Tests from "./pages/test";

function App() {
  return (
    <BrowserRouter>
      <Header />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/tests" element={<Tests />} />
      </Routes>
      
      <Footer />
    </BrowserRouter>
  );
}

export default App;
