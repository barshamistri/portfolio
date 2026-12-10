import React from "react";
import { GiLaptop } from "react-icons/gi";
import { GrReactjs } from "react-icons/gr";
import { TbApi } from "react-icons/tb";


function About() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "REST API",
    "Git & GitHub",
  ];

  return (
    <section className="min-h-screen bg-gray-950 text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">

       
        <div className="text-center mb-16">
          <p className="text-blue-400 font-medium mb-3">
            GET TO KNOW ME
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            About Me
          </h1>

          <div className="w-20 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>
        </div>

        
        <div className="grid md:grid-cols-2 gap-12 items-center">

          
          <div>
            <h2 className="text-3xl font-bold mb-5">
              Hi, I'm <span className="text-blue-400">Barsha</span> 
            </h2>

            <p className="text-gray-300 leading-7 mb-5">
              I'm a passionate frontend developer who enjoys building
              modern, responsive, and user-friendly websites using
              React and JavaScript.
            </p>

            <p className="text-gray-400 leading-7 mb-5">
              I enjoy learning new technologies and turning ideas into
              real-world web applications. Currently, I'm focusing on
              improving my React skills, working with APIs, and building
              professional projects.
            </p>

            <p className="text-gray-400 leading-7">
              My goal is to become a professional full-stack developer
              and build useful applications that solve real problems.
            </p>
          </div>

          
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-xl">

            <h3 className="text-2xl font-semibold mb-6">
              My Skills
            </h3>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-gray-800 border border-gray-700
                  rounded-lg text-gray-200 hover:border-blue-500
                  hover:text-blue-400 transition duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-gray-800">
              <div className="grid grid-cols-2 gap-6">

                <div>
                  <p className="text-gray-500 text-sm">
                    Focus
                  </p>
                  <p className="font-semibold mt-1">
                    Frontend Development
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">
                    Learning
                  </p>
                  <p className="font-semibold mt-1">
                    Full Stack Development
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">
                    Main Stack
                  </p>
                  <p className="font-semibold mt-1">
                    React + JavaScript
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">
                    Goal
                  </p>
                  <p className="font-semibold mt-1">
                    Professional Developer
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>

        
        <div className="mt-20">

          <h2 className="text-3xl font-bold text-center mb-10">
            What I Do
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-gray-900 border border-gray-800 p-7 rounded-2xl hover:-translate-y-2 transition duration-300">
              <div className="text-4xl mb-4"><GiLaptop /></div>

              <h3 className="text-xl font-semibold mb-3">
                Web Development
              </h3>

              <p className="text-gray-400 leading-6">
                I build responsive and modern websites using HTML,
                CSS, JavaScript, and React.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-7 rounded-2xl hover:-translate-y-2 transition duration-300">
              <div className="text-4xl mb-4"><GrReactjs /></div>

              <h3 className="text-xl font-semibold mb-3">
                React Development
              </h3>

              <p className="text-gray-400 leading-6">
                I create reusable React components and work with
                hooks, routing, forms, and state management.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-7 rounded-2xl hover:-translate-y-2 transition duration-300">
              <div className="text-4xl mb-4"><TbApi /></div>

              <h3 className="text-xl font-semibold mb-3">
                API Integration
              </h3>

              <p className="text-gray-400 leading-6">
                I work with REST APIs to fetch, create, update,
                and delete data in web applications.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;