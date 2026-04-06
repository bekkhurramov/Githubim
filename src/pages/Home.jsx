import ProfileSidebar from "../components/Profile.jsx";
import { Outlet } from "react-router-dom";
import {useState} from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";

export default function Home() {
    const [isActive, setIsActive] = useState(false);
    function toggleActive() {
        setIsActive(!isActive);
    }
    return (
      <div>
          <Header toggle={toggleActive} />
          <Navbar toggle={toggleActive} active={isActive} />
          <div className="bg-[#0d1117] min-h-screen pt-[32px]  font-sans text-[#e6edf3]">
              <div className="max-w-[1280px] mx-auto flex gap-[22px]">
                  <div className="w-[296px] shrink-0">
                      <ProfileSidebar />
                  </div>
                  <div className="flex-1">
                      <Outlet />
                  </div>
              </div>
          </div>
          <Footer />
      </div>
    );
}