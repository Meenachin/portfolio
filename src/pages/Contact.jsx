import {
  FaEnvelope,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { HiPaperAirplane } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

function Contact() {
    const navigate = useNavigate();
  return (
    <section className="min-h-screen bg-[#050816] text-white px-20 py-10">
 <div className="flex gap-4 mb-5">

<button
onClick={() => navigate("/")}
className="px-2 py-3 border border-cyan-500 rounded-xl hover:bg-cyan-600">
🏠 Home
</button>

</div>
      <div className="max-w-7xl mx-auto bg-[#0B1120]/80 border border-purple-500/20 rounded-3xl p-8">

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}
          <div>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <h1 className="text-4xl font-bold">
                Let's Work Together
              </h1>
            </div>

            <p className="text-gray-400 mb-10">
              Have a project in mind? Let's bring your ideas to life.
            </p>

            <div className="flex flex-wrap gap-10 mt-10">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-purple-500 text-xl" />
                <span>meenakshichintapalli.gcsj@gmail.com</span>
              </div>

             <div className="flex items-center gap-4">
  <FaLinkedin className="text-purple-500 text-xl" />
  <a
    href="https://www.linkedin.com/in/meenakshi-chintapalli-9bba86249"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-purple-400 transition"
  >
    linkedin.com/in/meenakshi-chintapalli-9bba86249
  </a>
</div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-purple-500 text-xl" />
                <span>India</span>
              </div>

            </div>

            {/* Envelope */}
            <div className="mt-16 flex justify-center">
              <div className="
              w-36 h-36 rounded-3xl
              bg-gradient-to-r
              from-purple-600
              to-blue-500
              flex justify-center items-center
              shadow-[0_0_40px_rgba(168,85,247,0.5)]
              ">
                <HiPaperAirplane className="text-7xl text-white" />
              </div>
            </div>

          </div>

          {/* Right Side */}
         <div className="bg-[#0B1120]/80 border border-purple-500/20 rounded-3xl p-8 flex flex-col justify-center items-center text-center">

  {/* Illustration */}
  

  <h2 className="text-3xl font-bold mb-4">
    Available for Opportunities 🚀
  </h2>

  <p className="text-gray-400 mb-8 leading-8">
    Open to freelance work and exciting collaborations.
    Let's build something amazing together.
  </p>

  <div className="space-y-3 text-left">

    <div className="flex items-center gap-3">
      <span className="text-green-400">✓</span>
      <span>Web Development</span>
    </div>

    <div className="flex items-center gap-3">
      <span className="text-green-400">✓</span>
      <span>Machine Learning Projects</span>
    </div>
    <div className="flex items-center gap-3">
      <span className="text-green-400">✓</span>
      <span>React Applications</span>
    </div>

    <div className="flex items-center gap-3">
      <span className="text-green-400">✓</span>
      <span>UI/UX Design</span>
    </div>

  </div>

  <div className="mt-8 bg-green-500/10 border border-green-500 rounded-xl px-6 py-3">
    <span className="text-green-400 font-semibold">
      Response Time: Within 24 Hours
    </span>
  </div>

</div>

        </div>

      </div>

    </section>
  );
}

export default Contact;