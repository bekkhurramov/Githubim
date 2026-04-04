import React, { useEffect, useState } from "react";
import axious from "../api/Intersepter.js";

export default function Profile() {
    const [user, setUser] = useState(null);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {

                const userRes = await axious.get("");
                setUser(userRes.data);


                const projectsRes = await axious.get("/projects", {
                    headers: { "Accept": "application/vnd.github+json" }
                });
                setProjects(projectsRes.data);
            } catch (err) {
                console.error("Xatolik yuz berdi:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <div className="bg-[#0d1117] min-h-screen flex items-center justify-center text-[#e6edf3] font-sans">Yuklanmoqda...</div>;


    return (
        <div className="bg-[#0d1117] min-h-screen text-[#e6edf3] font-sans">

            {/*<div className="border-b border-[#30363d] pt-[16px]">*/}
            {/*    <div className="max-w-[1280px] mx-auto px-[32px] flex gap-[24px] text-[14px]">*/}
            {/*        <div className="pb-[12px] border-b-[2px] border-transparent hover:border-[#8b949e] cursor-pointer">Overview</div>*/}
            {/*        <div className="pb-[12px] border-b-[2px] border-transparent hover:border-[#8b949e] cursor-pointer">Repositories <span className="bg-[#30363d] px-[6px] py-[1px] rounded-full text-[12px]">{user.public_repos}</span></div>*/}
            {/*        <div className="pb-[12px] border-b-[2px] border-[#f78166] font-semibold flex items-center gap-[8px]">*/}
            {/*            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M0 2.75C0 1.784.784 1 1.75 1h12.5c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 14.25 15H1.75A1.75 1.75 0 0 1 0 13.25V2.75Zm1.75-.25a.25.25 0 0 0-.25.25v10.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V2.75a.25.25 0 0 0-.25-.25H1.75Z"></path></svg>*/}
            {/*            Projects*/}
            {/*        </div>*/}
            {/*        <div className="pb-[12px] border-b-[2px] border-transparent hover:border-[#8b949e] cursor-pointer">Packages</div>*/}
            {/*        <div className="pb-[12px] border-b-[2px] border-transparent hover:border-[#8b949e] cursor-pointer">Stars</div>*/}
            {/*    </div>*/}
            {/*</div>*/}

            <div className="max-w-[1280px] mx-auto flex gap-[32px] px-[32px] py-[32px]">

                <div className="w-[296px] shrink-0">
                    <div className="mb-[16px]">
                        <img src={user.avatar_url} alt="Avatar" className="w-[296px] h-[296px] rounded-full border border-[#30363d]"/>
                    </div>
                    <h1 className="text-[24px] font-semibold">{user.name}</h1>
                    <h2 className="text-[20px] text-[#9198a1] font-light mb-[16px]">{user.login}</h2>
                    <p className="text-[16px] mb-[16px]">{user.bio}</p>
                    <button className="w-full bg-[#21262d] border border-[#30363d] py-[5px] rounded-[6px] text-[14px] font-medium mb-[16px] hover:bg-[#30363d]">
                        Edit profile
                    </button>
                    <div className="space-y-[4px] text-[14px]">
                        <div className="flex items-center gap-[8px]">
                            <svg
                                className="octicon octicon-location fill-[#9198a1]"
                                viewBox="0 0 16 16"
                                width="16"
                                height="16"
                            >
                                <path d="m12.596 11.596-3.535 3.536a1.5 1.5 0 0 1-2.122 0l-3.535-3.536a6.5 6.5 0 1 1 9.192-9.193 6.5 6.5 0 0 1 0 9.193Zm-1.06-8.132v-.001a5 5 0 1 0-7.072 7.072L8 14.07l3.536-3.534a5 5 0 0 0 0-7.072ZM8 9a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 9Z"></path>
                            </svg>

                            <span>{user.location}</span>
                        </div>
                        <div className="flex items-center gap-[8px]">
                            <svg
                                className="octicon octicon-mail fill-[#9198a1]"
                                viewBox="0 0 16 16"
                                width="16"
                                height="16"
                            >
                                <path d="M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 14H1.75A1.75 1.75 0 0 1 0 12.25v-8.5C0 2.784.784 2 1.75 2ZM1.5 12.251c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V5.809L8.38 9.397a.75.75 0 0 1-.76 0L1.5 5.809v6.442Zm13-8.181v-.32a.25.25 0 0 0-.25-.25H1.75a.25.25 0 0 0-.25.25v.32L8 7.88Z"></path>
                            </svg>
                            <span className="text-[#e6edf3]">{user.email}</span>
                        </div>
                    </div>
                </div>


                <div className="flex-1">
                    <div className="flex gap-[8px] mb-[16px]">
                        <div className="relative flex-1">
                            <span className="absolute inset-y-0 left-[12px] flex items-center text-[#9198a1]">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path
                                    d="M10.68 11.74a6 6 0 1 1 1.06-1.06l3.91 3.91a.75.75 0 1 1-1.06 1.06l-3.91-3.91ZM11.5 7a4.5 4.5 0 1 0-9 0 4.5 4.5 0 0 0 9 0Z"></path></svg>
                            </span>
                            <input
                                type="text"
                                placeholder="Search all projects"
                                className="w-full bg-[#0d1117] border border-[#30363d] rounded-[6px] py-[5px] pl-[36px] pr-[30px] text-[14px] outline-none focus:border-[#4493f8]"
                            />
                        </div>
                        <button className="bg-[#238636] hover:bg-[#2ea043] text-white px-[12px] py-[5px] rounded-[6px] text-[14px] font-semibold">
                            New project
                        </button>
                    </div>

                    <div className="border border-[#30363d] rounded-[6px] bg-[#0d1117] overflow-hidden">

                        <div className="bg-[#161b22] border-b border-[#30363d] p-[16px] flex justify-between items-center">
                            <div className="flex gap-[16px] text-[14px]">
                                <span className="flex items-center gap-[6px] cursor-pointer">
                                    <span className="font-semibold text-[#f0f6fc]">Open</span>
                                    <span className="bg-[#30363d] px-[6px] py-[1px] rounded-full text-[12px] text-[#9198a1]">{projects.length}</span>
                                </span>
                                <span className="flex items-center gap-[6px] text-[#9198a1] cursor-pointer hover:text-[#f0f6fc]">
                                    <span>Closed</span>
                                    <span className="bg-[#30363d] px-[6px] py-[1px] rounded-full text-[12px]">0</span>
                                </span>
                            </div>
                            <button className="text-[#9198a1] hover:text-[#f0f6fc] text-[14px]">Sort ▼</button>
                        </div>


                        {projects.length > 0 ? (
                            projects.map((project, index) => (
                                <ProjectItem key={project.id || index} project={project} index={index} />
                            ))
                        ) : (
                            <div className="p-[40px] text-center text-[#9198a1] text-[14px]">
                                No projects found.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

function ProjectItem({ project, index }) {
    return (
        <div className="p-[16px] flex justify-between items-start border-b border-[#30363d] last:border-none hover:bg-[#161b2250] transition-colors">
            <div className="flex gap-[12px]">
                <div className="text-[#9198a1] mt-[4px]">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M0 2.75C0 1.784.784 1 1.75 1h12.5c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 14.25 15H1.75A1.75 1.75 0 0 1 0 13.25V2.75Zm1.75-.25a.25.25 0 0 0-.25.25v10.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V2.75a.25.25 0 0 0-.25-.25H1.75Z"></path>
                    </svg>
                </div>
                <div>
                    <div className="flex items-center gap-[8px]">
                        <h4 className="text-[14px] font-semibold text-[#f0f6fc] hover:text-[#4493f8] cursor-pointer">
                            {project.name || project.title || "Untitled Project"}
                        </h4>
                        <span className="text-[12px] px-[7px] py-[0px] border border-[#30363d] rounded-full text-[#9198a1] font-medium">
                            {project.visibility || "Private"}
                        </span>
                    </div>
                    <p className="text-[12px] text-[#9198a1] mt-[4px]">
                        #{project.number || (index + 1)} updated {project.updated_at || "just now"}
                    </p>
                </div>
            </div>
            <button className="text-[#9198a1] hover:text-[#f0f6fc]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm13 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path></svg>
            </button>
        </div>
    );
}