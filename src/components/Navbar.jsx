import { NavLink } from "react-router-dom";

export default function Navbar() {
    const navStyles = ({ isActive }) =>
        `flex items-center gap-[8px] h-[100%] cursor-pointer relative no-underline transition-colors ${
            isActive ? "text-white font-semibold border-b-2 border-[#f0883e]" : "text-[#9198a1] hover:text-white"
        }`;

    return (
        <div className="flex items-center bg-[#010409] border-b border-[#3d444d] px-[16px] h-[48px] gap-[32px] text-[14px] select-none">


            <NavLink to="/" end className={navStyles}>
                <svg aria-hidden="true" height="16" viewBox="0 0 16 16" width="16" fill="currentColor" style={{ verticalAlign: "text-bottom" }}>
                    <path d="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.743 3.743 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z"></path>
                </svg>
                Overview
            </NavLink>


            <NavLink to="/repositores" className={navStyles}>
                <svg aria-hidden="true" height="16" viewBox="0 0 16 16" width="16" fill="currentColor" style={{ verticalAlign: "text-bottom" }}>
                    <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 1 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7a.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"></path>
                </svg>
                Repositories
                <span className="bg-[#30363d] text-white px-[6px] py-[1px] rounded-full text-[12px] ml-[4px]">70</span>
            </NavLink>

            <NavLink to="/projects" className={navStyles}>
                <svg aria-hidden="true" height="16" viewBox="0 0 16 16" width="16" fill="currentColor" style={{ verticalAlign: "text-bottom" }}>
                    <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25ZM1.5 6.5v7.75c0 .138.112.25.25.25H5V6.5Zm5 0v8h7.75a.25.25 0 0 0 .25-.25V6.5Zm8-1.5V1.75a.25.25 0 0 0-.25-.25H6.5V5Zm-13 0h5V1.5H1.75a.25.25 0 0 0-.25.25Z"></path>
                </svg>
                Projects
            </NavLink>


            <NavLink to="/packages" className={navStyles}>
                <svg aria-hidden="true" height="16" viewBox="0 0 16 16" width="16" fill="currentColor" style={{ verticalAlign: "text-bottom" }}>
                    <path d="M8.878.392a1.75 1.75 0 0 0-1.756 0l-5.25 3.045A1.75 1.75 0 0 0 1 4.951v6.098c0 .624.332 1.2.872 1.514l5.25 3.045a1.75 1.75 0 0 0 1.756 0l5.25-3.045c.54-.313.872-.89.872-1.514V4.951c0-.624-.332-1.2-.872-1.514ZM7.75 1.563a.25.25 0 0 1 .25 0l4.486 2.6L8 6.588 3.514 4.162ZM1.5 5.666l6 3.273v6.03l-4.987-2.892a.25.25 0 0 1-.125-.216V5.666Zm7.5 9.303v-6.03l6-3.273v5.432a.25.25 0 0 1-.125.216L9 14.969Z"></path>
                </svg>
                Packages
            </NavLink>


            <NavLink to="/stars" className={navStyles}>
                <svg aria-hidden="true" height="16" viewBox="0 0 16 16" width="16" fill="currentColor" style={{ verticalAlign: "text-bottom" }}>
                    <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z"></path>
                </svg>
                Stars
            </NavLink>
        </div>
    );
}