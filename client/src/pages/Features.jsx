import { features } from "../utils/featureData";
import { useNavigate } from "react-router-dom";
import Balancer from "react-wrap-balancer";
import { motion } from "framer-motion";

function Features() {
  const navigate = useNavigate();

  const animationSettings = {
    initial: { x: -200, opacity: 0 }, // Start off-screen to the left
    animate: { x: 0, opacity: 1 }, // Move into view
    transition: { type: "spring", stiffness: 50 }, // Smooth spring
  };

  return (
    <div className="bg-black flex-grow flex flex-col">
      {/* Header */}
      <div className="text-center mt-10 mb-12 px-4">
        <Balancer>
          <motion.h1
            {...animationSettings}
            transition={{ ...animationSettings.transition, delay: 0.3 }}
            className="md:text-4xl text-2xl font-bold 
                       bg-gradient-to-r from-purple-400 to-teal-400 
                       bg-clip-text text-transparent"
          >
            Features That Transform Your Mental Wellness Journey
          </motion.h1>

          <motion.p
            {...animationSettings}
            transition={{ ...animationSettings.transition, delay: 0.5 }}
            className="md:text-lg text-sm font-medium mt-4 text-gray-300 max-w-2xl mx-auto"
          >
            Discover tools and features designed to support your mental health
            and emotional well-being
          </motion.p>
        </Balancer>
      </div>

      {/* Feature Cards */}
      <div className="flex justify-center flex-wrap gap-8 px-6 pb-12 flex-grow items-center">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            onClick={() => navigate(feature.url)}
            aria-label={`Navigate to ${feature.title}`}
            {...animationSettings}
            transition={{
              ...animationSettings.transition,
              delay: 0.6 + index * 0.1, // stagger cards
            }}
            className="card cursor-pointer w-80 md:w-96 
                       bg-neutral-900 rounded-2xl shadow-md 
                       hover:shadow-lg hover:shadow-teal-500/40 
                       transition-all duration-300"
          >
            <div className="card-body p-6">
              {/* Icon */}
              <div className={`${feature.color} mb-4`}>
                <feature.icon size={36} />
              </div>

              {/* Title */}
              <h2 className="card-title text-teal-400 mb-2">{feature.title}</h2>

              {/* Description */}
              <p className="text-base text-gray-300 font-normal">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Features;
