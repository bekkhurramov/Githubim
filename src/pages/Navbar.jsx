import React, { useState } from "react";
import { Link } from "react-router-dom";
export default function Navbar() {
    const [active, setActive] = useState("Overview");

    return (
        <div className="flex items-center bg-[#010409] border-b border-[#3d444d] px-[16px] h-[48px] gap-[32px] text-[14px] select-none">
            <Link
                to="/"
                onClick={() => setActive("Overview")}
                className={`flex items-center gap-[8px] h-[100%] cursor-pointer relative no-underline ${
                    active === "Overview" ? "text-white font-semibold" : "text-[#9198a1] hover:text-white"
                }`}
            >
                <svg height="18" viewBox="0 0 16 16" width="18" fill={active === "Overview" ? "white" : "currentColor"}>
                    <path d="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.743 3.743 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z" />
                </svg>
                <div>Overview</div>
                {active === "Overview" && <div className="absolute bottom-0 left-0 w-[100%] h-[2px] bg-[#f0883e]" />}
            </Link>
            <Link
                to="/repositeis"
                onClick={() => setActive("Repositories")}
                className={`flex items-center gap-[8px] h-[100%] cursor-pointer relative no-underline ${
                    active === "Repositories" ? "text-white font-semibold" : "text-[#9198a1] hover:text-white"
                }`}
            >
                <svg height="18" viewBox="0 0 16 16" width="18" fill={active === "Repositories" ? "white" : "currentColor"}>
                    <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" />
                </svg>
                <div>Repositories</div>
                <div className="bg-[#30363d] text-white px-[6px] py-[2px] rounded-full text-[12px]">70</div>
                {active === "Repositories" && <div className="absolute bottom-0 left-0 w-[100%] h-[2px] bg-[#f0883e]" />}
            </Link>
            <Link
                to="/projects"
                onClick={() => setActive("Projects")}
                className={`flex items-center gap-[8px] h-[100%] cursor-pointer relative no-underline ${
                    active === "Projects" ? "text-white font-semibold" : "text-[#9198a1] hover:text-white"
                }`}
            >
                <svg height="18" viewBox="0 0 16 16" width="18" fill={active === "Projects" ? "white" : "currentColor"}>
                    <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25ZM6.5 6.5v8h7.75a.25.25 0 0 0 .25-.25V6.5Zm8-1.5V1.75a.25.25 0 0 0-.25-.25H6.5V5Zm-13 1.5v7.75c0 .138.112.25.25.25H5v-8ZM5 5V1.5H1.75a.25.25 0 0 0-.25.25V5Z" />
                </svg>
                <div>Projects</div>
                {active === "Projects" && <div className="absolute bottom-0 left-0 w-[100%] h-[2px] bg-[#f0883e]" />}
            </Link>
            <Link
                to="/packages"
                onClick={() => setActive("Packages")}
                className={`flex items-center gap-[8px] h-[100%] cursor-pointer relative no-underline ${
                    active === "Packages" ? "text-white font-semibold" : "text-[#9198a1] hover:text-white"
                }`}
            >
                <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    width="18"
                    height="18"
                    fill={active === "Packages" ? "white" : "currentColor"}
                >
                    <path d="m8.878.392 5.25 3.045c.54.314.872.89.872 1.514v6.098a1.75 1.75 0 0 1-.872 1.514l-5.25 3.045a1.75 1.75 0 0 1-1.756 0l-5.25-3.045A1.75 1.75 0 0 1 1 11.049V4.951c0-.624.332-1.201.872-1.514L7.122.392a1.75 1.75 0 0 1 1.756 0ZM7.875 1.69l-4.63 2.685L8 7.133l4.755-2.758-4.63-2.685a.248.248 0 0 0-.25 0ZM2.5 5.677v5.372c0 .09.047.171.125.216l4.625 2.683V8.432Zm6.25 8.271 4.625-2.683a.25.25 0 0 0 .125-.216V5.677L8.75 8.432Z" />
                </svg>
                <div>Packages</div>
                {active === "Packages" && <div className="absolute bottom-0 left-0 w-[100%] h-[2px] bg-[#f0883e]" />}
            </Link>
            <Link
                to="/stars"
                onClick={() => setActive("Stars")}
                className={`flex items-center gap-[8px] h-[100%] cursor-pointer relative no-underline ${
                    active === "Stars" ? "text-white font-semibold" : "text-[#9198a1] hover:text-white"
                }`}
            >
                <svg height="18" viewBox="0 0 16 16" width="18" fill={active === "Stars" ? "white" : "currentColor"}>
                    <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z" />
                </svg>
                <div>Stars</div>
                {active === "Stars" && <div className="absolute bottom-0 left-0 w-[100%] h-[2px] bg-[#f0883e]" />}
            </Link>
        </div>
    );
}