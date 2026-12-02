import { BrowserRouter, Route, Routes } from "react-router-dom";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
import LayoutShell from "./components/LayoutShell";
import Home from "./pages/Home";
import Industries from "./pages/Industries";
import About from "./pages/About";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <LayoutShell>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/about" element={<About />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </LayoutShell>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}