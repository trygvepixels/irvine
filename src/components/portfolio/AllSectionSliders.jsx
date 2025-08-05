"use client";
import { useEffect, useState } from "react";
import projects from "../data/projects";

export default function AllSectionSliders() {
  const [currentIndexes, setCurrentIndexes] = useState(projects.map(() => 0));
  const [fadeStates, setFadeStates] = useState(projects.map(() => true));

  useEffect(() => {
    const interval = setInterval(() => {
      // Start fade-out
      setFadeStates(projects.map(() => false));

      // Wait for fade-out to complete, then change image and fade in
      setTimeout(() => {
        setCurrentIndexes((prev) =>
          prev.map((index, sectionIdx) => {
            const total = projects[sectionIdx].images.length;
            return (index + 1) % total;
          })
        );
        setFadeStates(projects.map(() => true));
      }, 300); // match fade-out duration
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-2  ">
      {projects.map((section, idx) => {
        const currentImage = section.images[currentIndexes[idx]];
        const isVisible = fadeStates[idx];

        return (
          <div
            key={section.name}
            className=" py-8  items-start gap-6 group"
          >
            {/* Section Name */}
           

            {/* Image Block */}
            <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden ro unded-2xl shadow-lg border border-gray-200">
              <img
                src={currentImage.url}
                alt={currentImage.text}
                className={`w-full h-full hover:scale-110 transition-all ease-in-out object-cover transitio n-opacity duration-800  ${
                  isVisible ? "opacity-100" : "opacity-0"
                }`}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white text-sm md:text-base font-medium backdrop-blur-sm">
                {currentImage.text}
              </div>
            </div>

             <div className=" mt-2 ml-2 md:ml-0">
              <h2 className="text-2xl w-  md:text-3xl font-bold text-gray-900 group-hover:tracking-wide transition-all duration-300">
                {section.name}
              </h2>
              <div className="mt-2 h-[2px] w-12 bg-black group-hover:w-20 transition-all duration-300" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
