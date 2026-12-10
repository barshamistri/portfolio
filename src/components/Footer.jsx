import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#06080d] text-white">

      {/* Top CTA */}
      <div className="border-y border-white/10">

        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-end">

            {/* Left */}
            <div>

              <p className="mb-5 font-mono text-sm text-violet-400">
                Let's work together
              </p>

              <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Have an idea?
                <br />
                <span className="text-gray-500">
                  Let's build it.
                </span>
              </h2>

              <p className="mt-6 max-w-xl leading-7 text-gray-400">
                I'm always open to discussing new projects, creative ideas,
                or opportunities to be part of something meaningful.
              </p>

            </div>


            {/* Right */}
            <div className="lg:flex lg:justify-end">

              <Link
                to="/contact"
                className="group inline-flex items-center gap-4 rounded-full border border-white/10 bg-white px-6 py-4 transition duration-300 hover:border-violet-500/50 hover:bg-violet-500/10"
              >

                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-600 text-lg transition group-hover:rotate-45">
                  ↗
                </span>

                <span>
                  <span className="block text-sm text-gray-400">
                    Start a conversation
                  </span>

                  <span className="font-medium">
                    Get in touch
                  </span>
                </span>

              </Link>

            </div>

          </div>

        </div>

      </div>


      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">

            <Link
              to="/"
              className="inline-block text-2xl font-bold tracking-tight"
            >
              Barsha <span className="text-violet-500">Mistri</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-500">
              React developer focused on building modern, responsive and
              user-friendly web applications.
            </p>


           
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-gray-400">

              <span className="h-2 w-2 rounded-full bg-green-400"></span>

              Available for opportunities

            </div>

          </div>


        
          <div>

            <h3 className="mb-5 text-sm font-medium text-white">
              Navigation
            </h3>

            <div className="flex flex-col gap-4 text-sm text-gray-500">

              <Link
                to="/"
                className="transition hover:translate-x-1 hover:text-white"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="transition hover:translate-x-1 hover:text-white"
              >
                About
              </Link>

              <Link
                to="/skills"
                className="transition hover:translate-x-1 hover:text-white"
              >
                Skills
              </Link>

              <Link
                to="/projects"
                className="transition hover:translate-x-1 hover:text-white"
              >
                Projects
              </Link>

              <Link
                to="/contact"
                className="transition hover:translate-x-1 hover:text-white"
              >
                Contact
              </Link>

            </div>

          </div>


          
          <div>

            <h3 className="mb-5 text-sm font-medium text-white">
              Connect
            </h3>

            <div className="flex flex-col gap-4 text-sm">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-500 transition hover:text-white"
              >
                GitHub ↗
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-500 transition hover:text-white"
              >
                LinkedIn ↗
              </a>

              <a
             href="https://mail.google.com/mail/?view=cm&fs=1&to=barshamistri09@gmail.com"
             target="_blank"
             rel="noopener noreferrer"
             className="text-gray-500 transition hover:text-white"
             >
             Email ↗
             </a>

            </div>

          </div>

        </div>


        {/* Terminal signature */}
        <div className="mt-14 overflow-hidden rounded-xl border border-white/10 bg-[#0b0f16]">

          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">

            <span className="h-2.5 w-2.5 rounded-full bg-red-400"></span>
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400"></span>
            <span className="h-2.5 w-2.5 rounded-full bg-green-400"></span>

            <span className="ml-3 font-mono text-xs text-gray-600">
              terminal
            </span>

          </div>

          <div className="overflow-x-auto px-5 py-4 font-mono text-xs sm:text-sm">

            <span className="text-violet-400">
              $
            </span>

            <span className="ml-2 text-gray-400">
              echo
            </span>

            <span className="ml-2 text-green-400">
              "Thanks for visiting my portfolio."
            </span>

          </div>

        </div>


        {/* Bottom */}
        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-gray-600 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © 2026 barshamistri. All rights reserved.
          </p>

          <p className="font-mono">
            Designed & built with React
          </p>

          <Link
            to="/"
            className="transition hover:text-gray-300"
          >
            Back to top ↑
          </Link>

        </div>

      </div>

    </footer>
  );
}

export default Footer;