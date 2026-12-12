import React from "react";
import { Link } from "react-router-dom";

function Projects() {
  const projects = [
    {
      title: "Bazar",
      category: "E-Commerce",
      description:
        "A modern e-commerce website built with React. It includes product API integration, product management, cart functionality and responsive UI.",
      tech: ["React", "JavaScript", "Tailwind CSS", "REST API"],
      status: "Featured",
      github: "https://github.com/",
      demo: "#",
    },
    {
      title: "Car Marketplace",
      category: "Web Application",
      description:
        "A car marketplace interface where users can explore cars, view details and interact with product data through API integration.",
      tech: ["React", "JavaScript", "API", "Tailwind CSS"],
      status: "Project",
      github: "https://github.com/",
      demo: "#",
    },
    {
      title: "Product Management",
      category: "React Project",
      description:
        "A React application for fetching, adding and deleting products using REST API methods.",
      tech: ["React", "Fetch API", "REST API", "JavaScript"],
      status: "Project",
      github: "https://github.com/",
      demo: "#",
    },
  ];

  return (
    <main className="min-h-screen bg-[#080b12] px-6 py-20 text-white lg:px-8">

      <div className="mx-auto max-w-7xl">

        
        <div className="max-w-3xl">

          <p className="font-mono text-sm text-violet-400">
            03 / Projects
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">
            Things I've
            <span className="text-violet-500"> built.</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Here are some of the projects I've worked on while improving
            my skills in React, JavaScript, APIs and modern frontend
            development.
          </p>

        </div>


        
        <div className="mt-16 space-y-8">

          {projects.map((project, index) => (

            <article
              key={project.title}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0d111a] transition duration-300 hover:border-violet-500/30"
            >

              <div className="grid lg:grid-cols-5">

                
                <div className="relative min-h-[300px] overflow-hidden bg-gradient-to-br from-violet-950/50 via-[#111827] to-blue-950/40 p-8 lg:col-span-2">

                  
                  <div className="absolute right-6 top-5 font-mono text-sm text-gray-600">
                    0{index + 1}
                  </div>

                  <div className="flex h-full items-center justify-center">

                  
                    <div className="w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-[#080b12] shadow-2xl transition duration-500 group-hover:-translate-y-2">

                      
                      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">

                        <span className="h-2.5 w-2.5 rounded-full bg-red-400"></span>
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400"></span>
                        <span className="h-2.5 w-2.5 rounded-full bg-green-400"></span>

                      </div>

                   
                      <div className="p-5">

                        <div className="flex items-center justify-between">

                          <div className="h-3 w-20 rounded bg-violet-500/50"></div>

                          <div className="flex gap-2">
                            <div className="h-2 w-8 rounded bg-white/10"></div>
                            <div className="h-2 w-8 rounded bg-white/10"></div>
                          </div>

                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3">

                          <div className="h-20 rounded-lg bg-white/5"></div>
                          <div className="h-20 rounded-lg bg-white/5"></div>
                          <div className="h-20 rounded-lg bg-white/5"></div>
                          <div className="h-20 rounded-lg bg-white/5"></div>

                        </div>

                        <div className="mt-5 h-2 w-32 rounded bg-white/10"></div>
                        <div className="mt-2 h-2 w-24 rounded bg-white/5"></div>

                      </div>

                    </div>

                  </div>

                </div>


                
                <div className="p-8 lg:col-span-3 lg:p-12">

                 
                  <div className="flex flex-wrap items-center gap-3">

                    <span className="text-sm text-violet-400">
                      {project.category}
                    </span>

                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
                      {project.status}
                    </span>

                  </div>


                  
                  <h2 className="mt-4 text-3xl font-bold">
                    {project.title}
                  </h2>


                  
                  <p className="mt-5 max-w-2xl leading-7 text-gray-400">
                    {project.description}
                  </p>


                  
                  <div className="mt-7 flex flex-wrap gap-2">

                    {project.tech.map((technology) => (

                      <span
                        key={technology}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-gray-300"
                      >
                        {technology}
                      </span>

                    ))}

                  </div>


                  
                  <div className="mt-9 flex flex-wrap gap-4">

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-white/10 px-5 py-3 text-sm font-medium transition hover:bg-white/5"
                    >
                      GitHub ↗
                    </a>

                    <a
                      href= "https://bazar-store-theta.vercel.app"
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg bg-violet-600 px-5 py-3 text-sm font-medium transition hover:bg-violet-500"
                    >
                     <a href=""> Live Demo →</a>
                    </a>

                  </div>

                </div>

              </div>

            </article>

          ))}

        </div>


        
        <section className="mt-24 border-t border-white/10 pt-16">

          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">

            <div>

              <p className="font-mono text-sm text-violet-400">
                What I use
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                My development toolkit
              </h2>

            </div>

            <div className="flex flex-wrap gap-3">

              {[
                "React",
                "JavaScript",
                "HTML",
                "CSS",
                "Tailwind CSS",
                "REST API",
                "Git",
                "GitHub",
                "Node.js",
                "Express.js",
              ].map((skill) => (

                <span
                  key={skill}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-gray-300"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

        </section>


       
        <section className="mt-24 rounded-3xl border border-white/10 bg-[#0d111a] px-6 py-16 text-center">

          <p className="font-mono text-sm text-violet-400">
            Have an idea?
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Let's build something together.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            I'm always interested in working on interesting projects and
            learning new technologies.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-block rounded-xl bg-violet-600 px-6 py-3.5 font-medium transition hover:bg-violet-500"
          >
            Contact Me →
          </Link>

        </section>

      </div>

    </main>
  );
}

export default Projects;