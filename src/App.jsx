import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Landing from "./pages/Landing";
import BygDinKage from "./pages/BygDinKage";
import Opskrift from "./pages/Opskrift";
import "./styles/App.css";

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/byg-kage" element={<BygDinKage />} />
            <Route path="/opskrift" element={<Opskrift />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
