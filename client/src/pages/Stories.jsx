import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";
import { stories } from "../utils/storiesData";

function Stories() {
  return (
    <div className="bg-black min-h-screen flex flex-col items-center justify-center px-4 py-10">
      <h1
        className="text-center md:text-4xl text-2xl font-bold mb-10 
                     bg-gradient-to-r from-cyan-400 to-purple-400 
                     bg-clip-text text-transparent"
      >
        Relax & Listen: Guided Stories
      </h1>

      <div className="flex flex-wrap justify-center gap-x-7 gap-y-8">
        {stories.map((story, index) => (
          <div
            key={index}
            className="card card-compact bg-neutral-800 w-80 rounded-xl 
                       shadow-lg hover:shadow-cyan-400/40 
                       transform hover:scale-105 transition-all duration-300"
          >
            <figure>
              <img
                src="https://res.cloudinary.com/dmdlgpurh/image/upload/v1736843317/music-bg_wpizsb.jpg"
                alt="Story"
                className="rounded-t-xl w-full h-40 object-cover"
              />
            </figure>
            <div className="card-body p-5">
              <h2 className="card-title text-xl font-semibold text-cyan-400">
                {story.title}
              </h2>

              <div className="mt-4">
                <AudioPlayer
                  src={story.music}
                  volume={0.5}
                  className="rounded-lg"
                  style={{
                    backgroundColor: "black",
                    color: "white",
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Stories;
