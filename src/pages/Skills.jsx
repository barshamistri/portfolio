import React from "react";
import { SiHtml5 } from "react-icons/si";
import { IoLogoCss3 } from "react-icons/io";
import { IoLogoJavascript } from "react-icons/io";
import { GrReactjs } from "react-icons/gr";
import { RiTailwindCssFill } from "react-icons/ri";
import { AiFillApi } from "react-icons/ai";
import { FaGitAlt } from "react-icons/fa6";
import { FaSquareGithub } from "react-icons/fa6";

function Skills() {
  const skills = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 80 },
    { name: "React.js", level: 75 },
    { name: "Tailwind CSS", level: 80 },
    { name: "REST API", level: 70 },
    { name: "Git & GitHub", level: 75 },
  ];

  return (
    <section className="min-h-screen bg-gray-950 text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">

        
        <div className="text-center mb-16">
          <p className="text-blue-400 font-medium mb-3">
            MY EXPERTISE
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            My Skills
          </h1>

          <div className="w-20 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5">
            Here are some of the technologies and tools I use to
            create modern and responsive web applications.
          </p>
        </div>

        
        <div className="grid md:grid-cols-2 gap-8">

          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-gray-900 border border-gray-800
              rounded-2xl p-6 hover:border-blue-500
              transition duration-300"
            >

             
              <div className="flex justify-between mb-3">
                <h3 className="text-lg font-semibold">
                  {skill.name}
                </h3>

                <span className="text-blue-400">
                  {skill.level}%
                </span>
              </div>

              
              <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>

            </div>
          ))}

        </div>

        
        <div className="mt-20">

          <h2 className="text-3xl font-bold text-center mb-10">
            Technologies I Use
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:-translate-y-2 transition">
              <div className="text-4xl mb-3 ml-22"><SiHtml5 /></div>
              <h3 className="font-semibold">HTML5</h3>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:-translate-y-2 transition">
              <div className="text-4xl mb-3 ml-22"><IoLogoCss3 /></div>
              <h3 className="font-semibold">CSS3</h3>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:-translate-y-2 transition">
              <div className="text-4xl mb-3 ml-22"><IoLogoJavascript /></div>
              <h3 className="font-semibold">JavaScript</h3>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:-translate-y-2 transition">
              <div className="text-4xl mb-3 ml-22"><GrReactjs /></div>
              <h3 className="font-semibold">React</h3>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:-translate-y-2 transition">
              <div className="text-4xl mb-3 ml-22"><RiTailwindCssFill /></div>
              <h3 className="font-semibold">Tailwind CSS</h3>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:-translate-y-2 transition">
              <div className="text-4xl mb-3 ml-22"><AiFillApi /></div>
              <h3 className="font-semibold">REST API</h3>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:-translate-y-2 transition">
              <div className="text-4xl mb-3 ml-22"><FaGitAlt /></div>
              <h3 className="font-semibold">Git</h3>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:-translate-y-2 transition">
              <div className="text-4xl mb-3 ml-22 "><FaSquareGithub /></div>
              <h3 className="font-semibold">GitHub</h3>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;