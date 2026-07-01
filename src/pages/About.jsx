import {
  FaReact,
  FaPython,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaPhp,
  FaAngular,
} from "react-icons/fa";
import { FaGraduationCap } from "react-icons/fa";
import {
  SiTailwindcss,
  SiScikitlearn,
} from "react-icons/si";
import { FaServer } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
function About() {
      const navigate = useNavigate();
 
  return (
    <section className="min-h-screen bg-[#050816] text-white px-20 py-10">
   <div className="flex gap-4 mb-5">

<button
onClick={() => navigate("/")}
className="px-5 py-3 border border-cyan-500 rounded-xl hover:bg-cyan-600">
🏠 Home
</button>

</div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">

        {/* Left Side */}
        <div className="bg-[#0B1120]/80 border border-purple-500/20 rounded-3xl p-8 shadow-lg">

          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <h1 className="text-4xl font-bold">About Me</h1>
          </div>

          <p className="text-gray-400 leading-8">
           I specialize in Python, React, and Machine Learning, and I'm currently seeking opportunities to work on challenging projects, contribute to innovative teams, and continuously expand my technical expertise.
          </p>
<div className="mt-8">

  <div className="flex items-center gap-3 mb-6">
    <FaGraduationCap className="text-purple-500 text-2xl" />
    <h2 className="text-2xl font-semibold">
      Educational Qualifications
    </h2>
  </div>

  <div className="space-y-6">

    <div className="border-l-2 border-purple-500 pl-5">
      <h3 className="text-xl font-medium">
        Bachelor Of Technology (B.Tech)
      </h3>
<div className="border-l-2 border-purple-500 pl-5"></div>
      <p className="text-gray-400">
       Gayatri Vidya Parishad College Of Engineering For Women <p></p>2021 - 2025
      </p>
      </div>
      <div className="border-l-2 border-purple-500 pl-5">
       <p className="text-gray-400">
       Computer Science Enginering <p></p> Artificial Intelligence and Machine Learning
      </p>
    </div>

  </div>

</div>


        </div>
<div className="bg-[#0B1120]/80 border border-purple-500/20 rounded-3xl p-5 h-full">
<div className="flex items-center gap-3 mb-5">
  <div className="w-3 h-3 rounded-full bg-purple-500"></div>
  <h1 className="text-4xl font-bold">
    Skills
  </h1>
</div>
 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">

  <div className="skill-card">
    <FaPython className="text-yellow-400 text-5xl"/>
    <p>Python</p>
  </div>

  <div className="skill-card">
    <FaReact className="text-cyan-400 text-5xl"/>
    <p>React</p>
  </div>

  <div className="skill-card">
    <SiScikitlearn className="text-orange-500 text-5xl"/>
    <p>Machine Learning</p>
  </div>

  <div className="skill-card">
    <FaAngular className="text-red-500 text-5xl"/>
    <p>Angular</p>
  </div>

  <div className="skill-card">
    <FaPhp className="text-indigo-400 text-5xl"/>
    <p>PHP</p>
  </div>

  <div className="skill-card">
    <FaJs className="text-yellow-300 text-5xl"/>
    <p>JavaScript</p>
  </div>

  <div className="skill-card">
    <FaHtml5 className="text-orange-500 text-5xl"/>
    <p>HTML5</p>
  </div>

  <div className="skill-card">
    <FaCss3Alt className="text-blue-500 text-5xl"/>
    <p>CSS3</p>
  </div>

  <div className="skill-card">
    <SiTailwindcss className="text-cyan-400 text-5xl"/>
    <p>Tailwind CSS</p>
  </div>
<div className="skill-card">
  <FaServer className="text-orange-500 text-5xl"/>
  <p>XAMPP</p>
</div>
</div>
</div>
      </div>

    </section>
  );
}

export default About;