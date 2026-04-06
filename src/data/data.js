import npm from "../assets/img/npm.svg";
import containers from "../assets/img/containers.svg";
import ruby from "../assets/img/ruby.svg";
import nugent from "../assets/img/nugent.svg";
import pat from "../assets/img/pat.svg";

export const registries = [
    {
        title: "Apache Maven",
        desc: "A default package manager used for the Java programming language and the Java runtime environment.",
        icon: pat
    },
    {
        title: "NuGet",
        desc: "A free and open source package manager used for the Microsoft development platforms including .NET.",
        icon: npm
    },
    {
        title: "RubyGems",
        desc: "A standard format for distributing Ruby programs and libraries used for the Ruby programming language.",
        icon: ruby
    },
    {
        title: "npm",
        desc: "A package manager for JavaScript, included with Node.js. npm makes it easy for developers to share code.",
        icon: nugent
    },
    {
        title: "Containers",
        desc: "A single place for your team to manage Docker images and decide who can see and access your images.",
        icon: containers
    }
];