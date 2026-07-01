import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
function Hero() {
 const navigate = useNavigate();

  return (
   
    <section className="px-20 mt-10 flex items-center justify-between">

      {/* Left */}

      <div className="w-1/2">

        <p className="text-purple-400 text-xl mb-3">
          HI, I'M 👋
        </p>

        <h1 className="text-8xl font-bold leading-tight">
          {/* I Build
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {" "}Web
          </span>
          <br />
          Experiences */}
          Meenakshi Chintapalli
        </h1>

        <p className="text-gray-400 mt-6 text-xl">
          Crafting modern, scalable, and user-friendly digital experiences with clean and efficient code.
        </p>

        <div className="flex gap-5 mt-5">
        <button
  onClick={() => navigate("/projects")}
  className="
  px-8 py-4
  rounded-2xl
  bg-gradient-to-r
  from-blue-500
  to-pink-500
  hover:scale-105
  duration-300
  cursor-pointer"
>
  View My Work
</button>
        

        </div>

        <div className="flex gap-8 text-3xl mt-12">

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/meenakshi-chintapalli-9bba86249"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-blue-500 duration-300"
  >
    <FaLinkedin />
  </a>

  {/* GitHub */}
  <a
    href="https://github.com/YOUR_GITHUB_USERNAME"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-gray-400 duration-300"
  >
    <FaGithub />
  </a>

  {/* Instagram */}
  <a
    href="https://instagram.com/YOUR_INSTAGRAM_USERNAME"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-pink-500 duration-300"
  >
    <FaInstagram />
  </a>

 

</div>

      </div>

      {/* Right */}

    
    </section>
  );
}

export default Hero;