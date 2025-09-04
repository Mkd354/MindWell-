import { useState } from "react";
import { mediation } from "../utils/mediationData";

function Meditation() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleCardClick = (index) => {
    setHoveredIndex(hoveredIndex === index ? null : index);
  };

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  return (
    // Make this flex-grow so it takes all available space between navbar and footer
    <div className="bg-black flex-grow flex flex-col">
      <h1 className="text-center md:text-4xl text-xl mb-8 font-bold mt-5 text-sky-600">
        Your Guide to Mental Clarity: Meditation Videos
      </h1>

      <div className="flex justify-center mb-7 flex-wrap gap-y-5 gap-x-8 mt-6 flex-grow">
        {mediation.map((data, index) => (
          <div
            key={index}
            className="card card-compact bg-neutral-900 md:w-80 shadow-xl rounded-xl"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleCardClick(index)}
          >
            <figure>
              {hoveredIndex === index ? (
                <iframe
                  title="Meditation Video"
                  width="100%"
                  height="200"
                  src={data.preview}
                  frameBorder="0"
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="transition-all duration-500 ease-in-out"
                ></iframe>
              ) : (
                <img
                  src={data.image}
                  alt="Meditation Video Thumbnail"
                  className="w-full h-48 object-cover"
                />
              )}
            </figure>
            <div className="card-body p-5">
              <h2 className="card-title text-teal-400">{data.title}</h2>
              <p className="text-center font-medium text-gray-300">
                {data.author}
              </p>
              <div className="card-actions justify-center">
                <a href={data.video} target="_blank" rel="noopener noreferrer">
                  <button className="bg-sky-600 hover:bg-red-600 py-2 text-black font-semibold px-3 rounded-lg">
                    Watch Now
                  </button>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Meditation;
