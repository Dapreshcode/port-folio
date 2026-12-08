
import React from "react";
import project3 from "../assets/project3.jpeg";
import project4 from "../assets/project-4-cfcv.png";

const projects = [
  {
    title: "Blog Website – Smart Income Builders",
    description:
      "Engineered a high-performance, SEO-optimized blogging platform using Next.js, MDX, and Tailwind CSS, designed for scalability and content-driven growth. Implemented dynamic routing, MDX-based content management, and a responsive UI, alongside conversion-focused features such as calls-to-action, affiliate components, and structured content layouts to enhance user engagement and monetization potential.",
    image: project3,
    demo: "https://smart-income-builders.vercel.app/",
    github: "https://github.com/Dapreshcode/smart-income-builders.git",
    stack: ["React", "Next.js", "MDX", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Film & Content Platform – CFCV",
    description:
      "Developed a responsive film and content platform with a dedicated admin dashboard for managing and publishing stories. Implemented content management features, protected admin access, and a modern user interface using Next.js, React, and Tailwind CSS, with PostgreSQL and Prisma supporting the application's data layer.",
    image: project4,
    demo: "https://film-village.vercel.app",
    github: "https://github.com/Dapreshcode/film-village",
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Better Auth",
    ],
  },
];

export default function FeaturedProject() {
  return (
    <section className="py-24 px-6 bg-[#020617] text-white">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-16 text-center">
          Featured Projects
        </h2>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className={`rounded shadow-xl w-full ${
                  index % 2 !== 0 ? "lg:order-2" : ""
                }`}
              />

              {/* Project Info */}
              <div className={index % 2 !== 0 ? "lg:order-1" : ""}>
                <p className="text-yellow-400 text-sm font-semibold mb-3">
                  FEATURED PROJECT {index + 1}
                </p>

                <h3 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Technology Stack */}
                <div className="flex flex-wrap gap-3 mb-6">
                  {project.stack.map((technology) => (
                    <span
                      key={technology}
                      className="text-xs bg-gray-800 px-3 py-1 rounded-full"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex flex-wrap gap-4">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-yellow-400 text-black px-5 py-2 rounded-lg"
                  >
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-gray-600 px-5 py-2 rounded-lg"
                  >
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
