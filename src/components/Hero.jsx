import { TypeAnimation } from "react-type-animation";
import portimage2 from "../assets/portimage2.jpeg";

const Hero = () => {
  return (
    <section
      id="home"
      className="px-4 py-24 font-sans flex flex-col md:flex-row justify-center sm:px-[10vw] lg:px-[8vw]"
    >
      <div className="flex flex-col md:flex-row min-h-[70vh] items-center justify-center">
        {/* === LEFT SIDE: TEXT CONTENT === */}
        <div className="md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left">
          <h1 className="text-2xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Hi, I am
          </h1>

          <h2 className="mt-2 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
            Mohd Samar
          </h2>

          <h3 className="mt-5 wrap-break-words text-xl font-semibold text-white sm:text-2xl md:text-3xl">
            <span className="text-white">I am a </span>
            <TypeAnimation
              sequence={[
                "MERN Stack Developer",
                1600,
                "Frontend Developer",
                1600,
                "Backend Developer",
                1600,
                "UI/UX Developer",
                1600,
                "React Developer",
                1600,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-[#8245ec]"
            />
          </h3>

          <p className="mt-4 max-w-xl text-lg leading-relaxed text-gray-300 sm:text-xl">
            I am a MERN Stack Developer and Gen AI enthusiast passionate about
            building modern, responsive, and scalable web applications with clean UI and smooth user experiences.
          </p>

          <a
            href="https://drive.google.com/file/d/13xCcoKzwYNonmTbh1_cD6erHQFCWUywr/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-3 text-lg font-bold text-white transition-all duration-300 hover:scale-105 inline-block"
          >
            Download CV
          </a>
        </div>

        {/* === RIGHT SIDE: PROFILE IMAGE === */}
        <div className="md:w-1/2 flex justify-center md:justify-end items-center relative overflow-visible mt-10 md:mt-0">
          <div>
            <img
              src={portimage2}
              alt="Mohammad Samar"
              className="rounded-full border-4 border-cyan-500 shadow-2xl shadow-cyan-500/40 relative md:-translate-y-10 md:translate-x-20 transition-all duration-500 hover:scale-105 top-8 w-64 md:w-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;