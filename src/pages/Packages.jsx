import React from "react";
import { registries } from "../data/data.js";
import packages from "../assets/img/packages.svg"

export default function Packages() {

    const RegistryCard = ({ item }) => (
        <div className="border border-[#30363d] rounded-[6px] p-[24px] flex flex-col justify-between hover:border-[#8b949e] bg-transparent ">
            <div>
                <div className="flex items-center gap-[12px] mb-[16px]">

                    <img src={item.icon} alt={item.title} className="w-[24px] h-[24px]" />
                    <div className="text-[20px] font-semibold text-[#f0f6fc]">{item.title}</div>
                </div>
                <div className="text-[14px] text-[#9198a1]  mb-[24px]">
                    {item.desc}
                </div>
            </div>
            <button className="bg-[#21262d] border border-[#30363d] py-[5px] px-[16px] rounded-[6px] text-[14px] font-medium w-fit text-[#c9d1d9] hover:bg-[#30363d] hover:border-[#8b949e] ">
                Learn more
            </button>
        </div>
    );

    return (
        <div className="w-full text-[#e6edf3]">

            <div className="flex flex-col items-center text-center  mb-[10px]">
                <div className="mb-[24px]">

                    <img src={packages} alt="Packages logo" className="w-[56px] h-[56px]" />
                </div>
                <h1 className="text-[40px] font-semibold mb-[16px]">Get started with GitHub Packages</h1>
                <p className="text-[#9198a1] text-[16px] max-w-[800px] mb-[32px] ">
                    Safely publish packages, store your packages alongside your code, and share your packages privately with your team.
                </p>
                <div className="text-[#9198a1] mt-[20px] text-[20px] font-normal">Choose a registry</div>
            </div>


            <div className=" mx-auto mt-[16px]">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px] mb-[24px]">
                    {registries.slice(0, 3).map((item, index) => (
                        <RegistryCard key={index} item={item} />
                    ))}
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] md:w-[66.6%]">
                    {registries.slice(3).map((item, index) => (
                        <RegistryCard key={index} item={item} />
                    ))}
                </div>
            </div>
        </div>
    );
}