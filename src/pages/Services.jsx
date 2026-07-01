import {
  FaLaptopCode,
  FaChartLine,
  FaServer,
  FaPalette,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
function Services() {
     const navigate = useNavigate();
  return (
   <section className="min-h-screen bg-[#050816] text-white py-10 px-10">

  {/* Header */}
  <div className="flex items-center justify-between mb-16">

    {/* Home Button */}
    <button
      onClick={() => navigate("/")}
      className="px-4 py-3 border border-cyan-500 rounded-xl hover:bg-cyan-600"
    >
      🏠 Home
    </button>

    {/* Title */}
    <div className="text-center">
      <h1 className="text-5xl font-bold">
        Services I Provide
      </h1>

      <div className="w-20 h-1 bg-purple-500 mx-auto mt-4 rounded-full"></div>
    </div>

    {/* Empty div for balancing */}
    <div className="w-[100px]"></div>

  </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Card 1 */}
        <div className="service-card">

          <div className="icon-box bg-purple-600">
            <FaLaptopCode />
          </div>

          <h2>Web Development</h2>

          <p>
            I build fast, responsive and modern websites using
            React, HTML, CSS & more.
          </p>

          {/* <FaArrowRight className="arrow" /> */}

        </div>

        {/* Card 2 */}
        <div className="service-card">

          <div className="icon-box bg-blue-500">
            <FaChartLine />
          </div>

          <h2>Dashboard & Web Apps</h2>

          <p>
            I create powerful dashboards and web applications
            for business and analytics.
          </p>

          {/* <FaArrowRight className="arrow" /> */}

        </div>

        {/* Card 3 */}
        <div className="service-card">

          <div className="icon-box bg-pink-500">
            <FaServer />
          </div>

          <h2>Backend Development</h2>

          <p>
            I build secure APIs and backend systems using
            Python, Machine Learning & more.
          </p>

          {/* <FaArrowRight className="arrow" /> */}

        </div>

        {/* Card 4 */}
        <div className="service-card">

          <div className="icon-box bg-yellow-500">
            <FaPalette />
          </div>

          <h2>UI/UX Design</h2>

          <p>
            I design clean, modern and user-friendly
            interfaces that convert.
          </p>

          {/* <FaArrowRight className="arrow" /> */}

        </div>

      </div>

    </section>
  );
}

export default Services;