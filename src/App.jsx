import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home.jsx";
import RepositoresPage from "./pages/Repositores.jsx";
import Projects from "./pages/Projects.jsx";
import Packages from "./pages/Packages.jsx";
import Stars from "./pages/Stars.jsx";
import ProfileContent from "./pages/Profile.jsx";


export default function App() {

    return (
        <div>


            <Routes>

                <Route path="/" element={<HomePage />}>
                    <Route index element={<ProfileContent />} />
                    <Route path="/repositores" element={<RepositoresPage />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="packages" element={<Packages />} />
                    <Route path="stars" element={<Stars />} />
                </Route>
            </Routes>

        </div>
    );

}