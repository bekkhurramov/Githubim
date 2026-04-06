import React, { useEffect, useState } from "react";
import axios from "../api/Intersepter.js";

export default function Profile() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        axios.get("/user")
            .then(res => setUser(res.data))
            .catch(err => console.error(err));
    }, []);

    if (!user) return null;

    return (
        <div className="w-[300px] bg-[#0d1117] border border-[#30363d] rounded-xl text-[#e6edf3] font-sans py-2 shadow-2xl select-none">

            <div className="px-[14px] py-[8px] flex items-center justify-between hover:bg-[#1f242b] cursor-pointer transition-colors group">
                <div className="flex items-center gap-3 overflow-hidden">
                    <img src={user.avatar_url} alt="Avatar" className="w-[36px] h-[36px] rounded-full border border-[#30363d] flex-shrink-0" />
                    <div className="flex flex-col overflow-hidden">
                        <span className="text-[14px] font-semibold truncate leading-[1.25]">{user.login}</span>
                        <span className="text-[12px] text-[#9198a1] truncate leading-[1.25]">{user.name}</span>
                    </div>
                </div>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1]">
                    <path d="M5.22 14.78a.75.75 0 0 0 1.06-1.06L4.56 12h8.69a.75.75 0 0 0 0-1.5H4.56l1.72-1.72a.75.75 0 0 0-1.06-1.06l-3 3a.75.75 0 0 0 0 1.06l3 3Zm5.56-6.5a.75.75 0 1 1-1.06-1.06l1.72-1.72H2.75a.75.75 0 0 1 0-1.5h8.69L9.72 2.28a.75.75 0 0 1 1.06-1.06l3 3a.75.75 0 0 1 0 1.06l-3 3Z"></path>
                </svg>
            </div>

            <div className="px-2 mt-1">
                <div className="px-2 py-[6px] flex items-center gap-2 text-[14px] text-[#9198a1] hover:bg-[#1f242b] rounded-md cursor-pointer transition-colors group">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="group-hover:text-[#4493f8]">
                        <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm3.82 1.636a.75.75 0 0 1 1.038.175l.007.009c.103.118.22.222.35.31.264.178.683.37 1.285.37.602 0 1.02-.192 1.285-.371.13-.088.247-.192.35-.31l.007-.008a.75.75 0 0 1 1.222.87l-.022-.015c.02.013.021.015.021.015v.001l-.001.002-.002.003-.005.007-.014.019a2.066 2.066 0 0 1-.184.213c-.16.166-.338.316-.53.445-.63.418-1.37.638-2.127.629-.946 0-1.652-.308-2.126-.63a3.331 3.331 0 0 1-.715-.657l-.014-.02-.005-.006-.002-.003v-.002h-.001l.613-.432-.614.43a.75.75 0 0 1 .183-1.044ZM12 7a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM5 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm5.25 2.25.592.416a97.71 97.71 0 0 0-.592-.416Z"></path>
                    </svg>
                    <span className="text-[#e6edf3]">Set status</span>
                </div>
            </div>

            <div className="h-[1px] bg-[#30363d] my-2"></div>

            <nav className="px-2">
                <div className="flex items-center gap-2 px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                        <path d="M10.5 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1Z"></path>
                    </svg>
                    <span className="text-[14px]">Profile</span>
                </div>

                <div className="flex items-center gap-2 px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                        <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 1 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7a.75.75 0 0 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"></path>
                    </svg>
                    <span className="text-[14px]">Repositories</span>
                </div>

                <div className="flex items-center gap-2 px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                        <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"></path>
                    </svg>
                    <span className="text-[14px]">Stars</span>
                </div>

                <div className="flex items-center gap-2 px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                        <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25Zm7.47 3.97a.75.75 0 0 1 1.06 0l2 2a.75.75 0 0 1 0 1.06l-2 2a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L10.69 8 9.22 6.53a.75.75 0 0 1 0-1.06ZM6.78 6.53 5.31 8l1.47 1.47a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215l-2-2a.75.75 0 0 1 0-1.06l2-2a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042Z"></path>
                    </svg>
                    <span className="text-[14px]">Gists</span>
                </div>

                <div className="flex items-center gap-2 px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                        <path d="M1.75 16A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5c0 .085-.006.168-.018.25h2.268a.25.25 0 0 0 .25-.25V8.285a.25.25 0 0 0-.111-.208l-1.055-.703a.749.749 0 1 1 .832-1.248l1.055.703c.487.325.779.871.779 1.456v5.965A1.75 1.75 0 0 1 14.25 16h-3.5a.766.766 0 0 1-.197-.026c-.099.017-.2.026-.303.026h-3a.75.75 0 0 1-.75-.75V14h-1v1.25a.75.75 0 0 1-.75.75Zm-.25-1.75c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v1.25h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25ZM3.75 6h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 3.75A.75.75 0 0 1 3.75 3h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 3.75Zm4 3A.75.75 0 0 1 7.75 6h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 7 6.75ZM7.75 3h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 9.75A.75.75 0 0 1 3.75 9h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 9.75ZM7.75 9h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5Z"></path>
                    </svg>
                    <span className="text-[14px]">Organizations</span>
                </div>

                <div className="flex items-center gap-2 px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                        <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25ZM1.75 1.5a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25ZM3.5 3.75a.75.75 0 0 1 .75-.75h7a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1-.75-.75Zm0 3a.75.75 0 0 1 .75-.75h7a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1-.75-.75Zm0 3a.75.75 0 0 1 .75-.75h7a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1-.75-.75Zm0 3a.75.75 0 0 1 .75-.75h4a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1-.75-.75Z"></path>
                    </svg>
                    <span className="text-[14px]">Enterprises</span>
                </div>

                <div className="flex items-center gap-2 px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                        <path d="m8 14.25.345.666a.75.75 0 0 1-.69 0l.345-.666Zm0 0L4.47 12.358a5 5 0 1 1 7.061-7.06l1.324 1.325-1.324 1.324a5 5 0 0 1-3.531 1.465Z"></path>
                    </svg>
                    <span className="text-[14px]">Sponsors</span>
                </div>
            </nav>

            <div className="h-[1px] bg-[#30363d] my-2"></div>

            <nav className="px-2">
                <div className="flex items-center gap-2 px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                        <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm2.42-3.5a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1-.75-.75Zm0 3.5a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1-.75-.75Zm0 3.5a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1-.75-.75Z"></path>
                    </svg>
                    <span className="text-[14px]">Settings</span>
                </div>

                <div className="flex items-center gap-2 px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                        <path d="M7.998 15.025c-4.569 0-7.998-2.126-7.998-5.75 0-2.015 1.251-3.582 3.125-4.417.469-.208.973-.34 1.493-.393.18-.018.354.12.354.302V5.5c0 .138-.112.25-.25.25-.333 0-.654.048-.958.136-.931.272-1.637.892-1.637 1.614 0 .801.83 1.442 2.125 1.631V9.5c0 .138.112.25.25.25h1.5a.25.25 0 0 0 .25-.25V9.131c1.295-.189 2.125-.83 2.125-1.631 0-.722-.706-1.342-1.637-1.614a3.34 3.34 0 0 0-.958-.136.25.25 0 0 1-.25-.25V4.767c0-.182.174-.32.354-.302.52.053 1.024.185 1.493.393 1.874.835 3.125 2.402 3.125 4.417 0 3.624-3.429 5.75-7.998 5.75Z"></path>
                    </svg>
                    <span className="text-[14px]">Copilot settings</span>
                </div>

                <div className="flex items-center justify-between px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <div className="flex items-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                            <path d="M10.5 1.5a.75.75 0 0 1 .75.75v1.5h1.5a.75.75 0 0 1 0 1.5h-1.5v1.5a.75.75 0 0 1-1.5 0v-1.5h-1.5a.75.75 0 0 1 0-1.5h1.5v-1.5a.75.75 0 0 1 .75-.75ZM2.5 4.5h4a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1 0-1.5Zm0 3.5h7a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1 0-1.5Zm0 3.5h7a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1 0-1.5Z"></path>
                        </svg>
                        <span className="text-[14px]">Feature preview</span>
                    </div>
                    <span className="text-[11px] font-medium px-[6px] py-[1px] rounded-full border border-[#1f6feb] text-[#4493f8]">New</span>
                </div>

                <div className="flex items-center gap-2 px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                        <path d="M8 12.75a4.75 4.75 0 1 1 0-9.5 4.75 4.75 0 0 1 0 9.5Zm0-1.5a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5Z"></path>
                    </svg>
                    <span className="text-[14px]">Appearance</span>
                </div>

                <div className="flex items-center gap-2 px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                        <path d="M8 3.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm-2.5 2h5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0V7H9v5.5a.5.5 0 0 1-1 0V10H8v2.5a.5.5 0 0 1-1 0V7H6v1a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Z"></path>
                    </svg>
                    <span className="text-[14px]">Accessibility</span>
                </div>

                <div className="flex items-center justify-between px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors">
                    <div className="flex items-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                            <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25ZM1.75 1.5a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25ZM3.5 3.75a.75.75 0 0 1 .75-.75h7a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1-.75-.75Zm0 3a.75.75 0 0 1 .75-.75h7a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1-.75-.75Zm0 3a.75.75 0 0 1 .75-.75h7a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1-.75-.75Zm0 3a.75.75 0 0 1 .75-.75h4a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1-.75-.75Z"></path>
                        </svg>
                        <span className="text-[14px]">Try Enterprise</span>
                    </div>
                    <span className="text-[11px] font-medium px-[6px] py-[1px] rounded-full border border-[#30363d] text-[#9198a1]">Free</span>
                </div>
            </nav>

            <div className="h-[1px] bg-[#30363d] my-2"></div>

            <div className="px-2">
                <div className="flex items-center gap-2 px-2 py-[6px] hover:bg-[#1f242b] rounded-md cursor-pointer group transition-colors text-[14px]">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-[#9198a1] group-hover:text-[#e6edf3]">
                        <path d="M2 2.75C2 1.784 2.784 1 3.75 1h2.5a.75.75 0 0 1 0 1.5h-2.5a.25.25 0 0 0-.25.25v10.5c0 .138.112.25.25.25h2.5a.75.75 0 0 1 0 1.5h-2.5A1.75 1.75 0 0 1 2 13.25V2.75Zm10.44 4.5H6.75a.75.75 0 0 0 0 1.5h5.69l-1.97 1.97a.75.75 0 1 0 1.06 1.06l3.25-3.25a.75.75 0 0 0 0-1.06l-3.25-3.25a.75.75 0 1 0-1.06 1.06l1.97 1.97Z"></path>
                    </svg>
                    <span>Sign out</span>
                </div>
            </div>
        </div>
    );
}