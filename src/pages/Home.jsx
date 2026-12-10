import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">

     
      <section className="relative overflow-hidden">

       
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl"></div>

        <div className="absolute top-40 -right-40 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl"></div>

        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            
            <div>

              
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-300">
                <span className="h-2 w-2 rounded-full bg-green-400"></span>
                Available for opportunities
              </div>

              
              <p className="mb-4 font-mono text-sm text-violet-400">
                Hello, I'm a
              </p>

              
              <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                React
                <span className="text-violet-500"> Developer</span>
              </h1>

              <h2 className="mt-4 text-2xl font-medium text-gray-300 sm:text-3xl">
                I build modern web experiences.
              </h2>

              
              <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
                I’m a passionate web developer focused on building clean,
                responsive and user-friendly applications using React,
                JavaScript and modern web technologies.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">

                <Link
                  to="/projects"
                  className="rounded-xl bg-violet-600 px-6 py-3.5 font-medium transition hover:bg-violet-500"
                >
                  View My Projects →
                </Link>

                <Link
                  to="/contact"
                  className="rounded-xl border border-white/15 px-6 py-3.5 font-medium text-gray-200 transition hover:bg-white/5"
                >
                  Contact Me
                </Link>

              </div>

             
              <div className="mt-8 flex items-center gap-6 text-sm text-gray-400">

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  LinkedIn ↗
                </a>

              </div>

            </div>


            <div className="relative">

            
              <div className="absolute inset-0 rounded-3xl bg-violet-600/10 blur-3xl"></div>

              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d111a] shadow-2xl">

                
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">

                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400"></span>
                    <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
                    <span className="h-3 w-3 rounded-full bg-green-400"></span>
                  </div>

                  <p className="font-mono text-xs text-gray-500">
                    developer.js
                  </p>

                  <div></div>

                </div>


                <div className="overflow-x-auto p-6 font-mono text-sm leading-8">

                  <p>
                    <span className="text-violet-400">const</span>{" "}
                    <span className="text-blue-300">developer</span>{" "}
                    <span className="text-gray-400">=</span>{" "}
                    <span className="text-yellow-300">{"{"}</span>
                  </p>

                  <p className="pl-6">
                    <span className="text-gray-400">name:</span>{" "}
                    <span className="text-green-400">
                      "Barsha Mistri"
                    </span>,
                  </p>

                  <p className="pl-6">
                    <span className="text-gray-400">role:</span>{" "}
                    <span className="text-green-400">
                      "React Developer"
                    </span>,
                  </p>

                  <p className="pl-6">
                    <span className="text-gray-400">location:</span>{" "}
                    <span className="text-green-400">
                      "Nepal"
                    </span>,
                  </p>

                  <p className="pl-6">
                    <span className="text-gray-400">skills:</span>{" "}
                    <span className="text-yellow-300">[</span>
                  </p>

                  <p className="pl-12 text-green-400">
                    "React",
                  </p>

                  <p className="pl-12 text-green-400">
                    "JavaScript",
                  </p>

                  <p className="pl-12 text-green-400">
                    "Tailwind CSS",
                  </p>

                  <p className="pl-12 text-green-400">
                    "REST API",
                  </p>

                  <p className="pl-6 text-yellow-300">
                    ],
                  </p>

                  <p className="pl-6">
                    <span className="text-gray-400">learning:</span>{" "}
                    <span className="text-green-400">
                      "Node.js + Express"
                    </span>
                  </p>

                  <p className="text-yellow-300">
                    {"}"}
                  </p>

                  <div className="mt-7 border-t border-white/10 pt-5">

                    <p className="text-gray-500">
                      $ npm run build
                    </p>

                    <p className="mt-2 text-green-400">
                      ✓ Project compiled successfully
                    </p>

                    <p className="text-gray-500">
                      ✓ Ready to create something great
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


     
      <section className="border-y border-white/10 bg-white/[0.015]">

        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">

          <p className="mb-5 text-center text-xs uppercase tracking-[0.25em] text-gray-500">
            Technologies I work with
          </p>

          <div className="flex flex-wrap justify-center gap-3">

            {[
              "HTML5",
              "CSS3",
              "JavaScript",
              "React",
              "Tailwind CSS",
              "REST API",
              "Git",
              "GitHub",
            ].map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-300 transition hover:border-violet-500/40 hover:text-white"
              >
                {tech}
              </span>
            ))}

          </div>

        </div>

      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

          <div>

            <p className="mb-3 font-mono text-sm text-violet-400">
              01 / About me
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              Turning ideas into
              <span className="text-violet-500"> real products.</span>
            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-400">
              I enjoy creating web applications that are simple to use,
              responsive across devices and built with clean code. I’m
              continuously improving my React and frontend development skills
              while exploring backend technologies.
            </p>

            <Link
              to="/about"
              className="mt-6 inline-block font-medium text-violet-400 hover:text-violet-300"
            >
              More about me →
            </Link>

          </div>

        </div>

      </section>


      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">

        <div className="mb-10">

          <p className="mb-3 font-mono text-sm text-violet-400">
            02 / Featured project
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            What I've been building
          </h2>

        </div>


        <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-[#0d111a] lg:grid-cols-2">

          
          <div className="min-h-[350px] bg-gradient-to-br from-violet-950/50 via-[#111827] to-blue-950/40 p-8">

            <div className="flex h-full items-center justify-center">

              <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#080b12] p-6 shadow-2xl">

                <div className="mb-6 flex items-center justify-between">
                  <span className="font-bold">BAZAR</span>
                  <span className="text-xs text-gray-500">
                    E-Commerce
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">

                  <div className="h-24 rounded-xl bg-white/5"></div>
                  <div className="h-24 rounded-xl bg-white/5"></div>
                  <div className="h-24 rounded-xl bg-white/5"></div>
                  <div className="h-24 rounded-xl bg-white/5"></div>

                </div>

                <div className="mt-5 h-3 w-2/3 rounded bg-white/10"></div>
                <div className="mt-3 h-3 w-1/2 rounded bg-white/5"></div>

              </div>

            </div>

          </div>


          
          <div className="p-8 lg:p-12">

            <p className="text-sm text-violet-400">
              Featured Project
            </p>

            <h3 className="mt-3 text-3xl font-bold">
              Bazar — E-Commerce Website
            </h3>

            <p className="mt-5 leading-7 text-gray-400">
              A modern e-commerce project built with React. It includes
              product fetching, product management, cart functionality,
              forms and API integration.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">

              {[
                "React",
                "JavaScript",
                "Tailwind",
                "REST API",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                >
                  {tech}
                </span>
              ))}

            </div>

            <Link
              to="/projects"
              className="mt-8 inline-flex items-center rounded-lg border border-white/10 px-5 py-3 text-sm font-medium transition hover:bg-white/5"
            >
              View project →
            </Link>

          </div>

        </div>

      </section>


      
      <section className="border-t border-white/10">

        <div className="mx-auto max-w-5xl px-6 py-24 text-center">

          <p className="font-mono text-sm text-violet-400">
            Have a project in mind?
          </p>

          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            Let's build something
            <span className="text-violet-500"> meaningful.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">
            I'm always interested in learning, building and working on
            interesting web projects.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-block rounded-xl bg-violet-600 px-7 py-3.5 font-medium transition hover:bg-violet-500"
          >
            Let's Talk →
          </Link>

        </div>

      </section>


      
      <footer className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">

          <p>
            © 2026 barshamitri. All rights reserved.
          </p>

          <p className="font-mono">
            Built with React + Tailwind CSS
          </p>

        </div>

      </footer>

    </main>
  );
}

export default Home;