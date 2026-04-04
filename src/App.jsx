import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home.jsx";
import Repositories from "./pages/Repositories.jsx";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./pages/Navbar.jsx";
import Projects from "./pages/Projects.jsx";
import Packages from "./pages/Packages.jsx";
import Stars from "./pages/Stars.jsx";

export default function App() {
    return (
        <div>
            <Header />
            <Navbar />
            <Routes>
                <Route index element={<HomePage />} />
                <Route path="/repositeis" element={<Repositories />} />
                <Route path="/projects" element={<Projects />} />

                <Route path="/packages" element={<Packages />} />
                <Route path="/stars" element={<Stars />} />
            </Routes>
            <Footer />
        </div>
    );
}