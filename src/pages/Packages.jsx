import React, { useEffect, useState } from "react";
import axious from "../api/Intersepter.js";

export default function Packages() {
    const [user, setUser] = useState(null);
    useEffect(() => {
        axious.get("").then((res) => {
            setUser(res.data);
        }).catch(err => console.log(err));
    }, []);

    const registries = [
        {
            title: "Apache Maven",
            desc: "A default package manager used for the Java programming language and the Java runtime environment.",
            icon: "./public/pat.svg"
        },
        {
            title: "NuGet",
            desc: "A free and open source package manager used for the Microsoft development platforms including .NET.",
            icon: "./public/nugent.svg"
        },
        {
            title: "RubyGems",
            desc: "A standard format for distributing Ruby programs and libraries used for the Ruby programming language.",
            icon: "./public/ruby.svg"
        },
        {
            title: "npm",
            desc: "A package manager for JavaScript, included with Node.js. npm makes it easy for developers to share code.",
            icon: "./public/npm.svg"
        },
        {
            title: "Containers",
            desc: "A single place for your team to manage Docker images and decide who can see and access your images.",
            icon: "./public/containers.svg"
        }
    ];

    const RegistryCard = ({ item, index }) => (
        <div key={index} className="border border-[#30363d] rounded-[6px] p-[24px] flex flex-col justify-between hover:border-[#8b949e] ">
            <div>
                <div className="flex items-center gap-[12px] mb-[16px]">
                    <img src={item.icon} alt="icon" className="w-[24px] h-[24px]" />
                    <div className="text-[20px] font-semibold">{item.title}</div>
                </div>
                <div className="text-[14px] text-[#9198a1] leading-[1.6] mb-[24px]">
                    {item.desc}
                </div>
            </div>
            <button className="bg-[#21262d] border border-[#30363d] py-[5px] px-[16px] rounded-[6px] text-[14px] font-medium w-fit">
                Learn more
            </button>
        </div>
    );

    if (!user) return <div className="p-[40px] text-white">Yuklanmoqda...</div>;

    return (
        <div className="bg-[#0d1117] min-h-screen p-[32px] font-sans text-[#e6edf3] ">
            <div className="max-w-[1280px]  mx-auto grid grid-cols-3 ">
                <div className="w-[296px]">
                    <div className="relative mb-[16px]">
                        <img src={user.avatar_url} alt="Avatar" className="w-[100%] rounded-full border border-[#30363d]"/>
                        <div className="absolute bottom-[16px] right-[8px] bg-[#0d1117] border border-[#30363d] rounded-full p-[6px] shadow-lg">
                            <svg height="18" viewBox="0 0 16 16" width="18" className="fill-[#9198a1]">
                                <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm7 3c1.35 0 2.22-.61 2.72-1.22l.14-.17a.75.75 0 1 1 1.14.98l-.14.17C11.53 11.89 10.15 13 8 13c-2.15 0-3.53-1.11-4.36-2.24l-.14-.17a.75.75 0 1 1 1.14-.98l.14.17C5.78 10.39 6.65 11 8 11ZM5 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm5 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"></path>
                            </svg>
                        </div>
                    </div>
                    <div className="text-[24px] font-semibold leading-[1.25]">{user.name}</div>
                    <div className="text-[20px] text-[#9198a1] font-light mb-[16px]">{user.login}</div>
                    <div className="text-[16px] mb-[16px]">{user.bio}</div>
                    <button className="w-[100%] bg-[#21262d] border border-[#30363d] py-[5px] rounded-[6px] text-[14px] font-medium mb-[16px]">
                        Edit profile
                    </button>
                    <div className="space-y-[4px] text-[14px] border-b border-[#30363d] pb-[16px] mb-[16px]">
                        <div className="flex items-center gap-[8px]">
                            <svg className="fill-[#9198a1]" width="16" height="16" viewBox="0 0 16 16">
                                <path d="m12.596 11.596-3.535 3.536a1.5 1.5 0 0 1-2.122 0l-3.535-3.536a6.5 6.5 0 1 1 9.192-9.193 6.5 6.5 0 0 1 0 9.193Zm-1.06-8.132v-.001a5 5 0 1 0-7.072 7.072L8 14.07l3.536-3.534a5 5 0 0 0 0-7.072ZM8 9a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 9Z"></path>
                            </svg>
                            <div>{user.location}</div>
                        </div>
                        <div className="flex items-center gap-[8px]">
                            <svg className="fill-[#9198a1]" width="16" height="16" viewBox="0 0 16 16">
                                <path d="M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 14H1.75A1.75 1.75 0 0 1 0 12.25v-8.5C0 2.784.784 2 1.75 2ZM1.5 3.75v.781c0 .341.155.663.422.877l6.078 4.862l6.078-4.862a1.103 1.103 0 0 0 .422-.877v-.781a.25.25 0 0 0-.25-.25H1.75a.25.25 0 0 0-.25.25Zm13 2.181l-5.456 4.365a2.6 2.6 0 0 1-3.088 0L1.5 5.931v6.319c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25Z"></path>
                            </svg>
                            <div className="truncate">{user.email }</div>
                        </div>
                    </div>
                </div>


                <div className="col-span-2">
                    <div className="flex flex-col  justify-center   text-center mt-[48px] mb-[20px]">
                        <div className="mb-[24px] justify-center ml-[455px] w-[56px] h-[56px]">
                            <img src="/public/packages_logo.svg" alt="p"/>
                        </div>
                        <div className="text-[40px] font-semibold mb-[16px]">Get started with GitHub Packages</div>
                        <div className="text-[#9198a1] text-[15px] max-w-[800px] mb-[32px] leading-[1.5]">
                            Safely publish packages, store your packages alongside your code, and share your packages privately with your team.
                        </div>
                        <div className="text-[#9198a1] text-[16px] mt-[30px]">Choose a registry</div>
                    </div>


                    <div className="grid grid-cols-3 gap-[24px] ">
                        {registries.slice(0, 3).map((item, index) => (
                            <RegistryCard key={index} item={item} index={index} />
                        ))}
                    </div>
                    <div className="grid grid-cols-2 gap-[24px] w-[66%]  mt-[25px] ">
                        {registries.slice(3).map((item, index) => (
                            <RegistryCard key={index} item={item} index={index} />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}