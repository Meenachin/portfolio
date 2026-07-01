import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Projects() {
  const navigate = useNavigate();
const [category, setCategory] = useState("projects");
const [selectedProject, setSelectedProject] = useState(null);
const [currentImage, setCurrentImage] = useState(0);
const jewelleryImages = [
  "/images/jewellery 1.PNG",
  "/images/jewellery 2.PNG",
  "/images/jewellery 3.PNG",
  "/images/jewellery 4.PNG",
  "/images/jewellery 5.PNG",
  "/images/jewellery 6.PNG",
  "/images/jewellery 7.PNG",
  "/images/jewellery 8.PNG",
];

const dashboardImages = [
  "/images/ai1.PNG",
  "/images/ai2.PNG",
  "/images/ai3.PNG",
  "/images/ai4.PNG",
  "/images/ai5.PNG",
];
  return (
    <section className="min-h-screen bg-[#050816] text-white px-20 py-10">

      {/* Home Button */}
    <div className="flex items-center justify-between mb-12">

  <button
    onClick={() => navigate("/")}
    className="px-5 py-3 border border-cyan-500 rounded-xl hover:bg-cyan-600"
  >
    🏠 Home
  </button>
 <div className="flex gap-5">
 <button
onClick={() => setCategory("websites")}
className="px-5 py-3 border border-purple-500 rounded-xl hover:bg-purple-600">
🌐 Websites
</button>

<button
onClick={() => setCategory("dashboards")}
className="px-5 py-3 border border-purple-500 rounded-xl hover:bg-purple-600">
📊 Dashboards
</button>

<button
onClick={() => setCategory("projects")}
className="px-5 py-3 border border-purple-500 rounded-xl hover:bg-purple-600">
🚀 Projects
</button>
</div>
{category === "websites" && (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {/* Website cards */}
  </div>
)}

{category === "dashboards" && (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {/* Dashboard cards */}
  </div>
)}

{category === "projects" && (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {/* Project cards */}
  </div>
)}
</div>

      {/* Heading */}
     
      {/* Project Cards */}
     {/* Cards */}

{category === "websites" && (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

    <div className="service-card">
      <img
        src="/images/jewellery.PNG"
        alt="Jewellery Website"
        className="w-full h-52 object-cover rounded-xl mb-5"
      />

      <h2 className="text-2xl font-bold">
      Jewellery Website
      </h2>

      <p className="text-gray-400 mt-2">
        A modern and elegant jewellery shopping website with a responsive user interface.
      </p>
<button
className="mt-0 text-purple-400"
onClick={()=>{
setSelectedProject("jewellery");
setCurrentImage(0);
}}
>
View Details →
</button>
    </div>

  </div>
)}

{category === "dashboards" && (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

    <div className="service-card">
      <img
        src="/images/ai dashboard.PNG"
        alt="AI Dashboard"
        className="w-full h-52 object-cover rounded-xl mb-5"
      />

      <h2 className="text-2xl font-bold">
        AI Dashboard
      </h2>

      <p className="text-gray-400 mt-2">
        AI-powered dashboard for monitoring analytics, reports, and insights.
      </p>
<button
className="mt-0 text-purple-400"
onClick={()=>{
setSelectedProject("dashboard");
setCurrentImage(0);
}}
>
View Details →
</button>
    </div>

  </div>
)}

{category === "projects" && (
  <div className="flex justify-center items-center h-80">

    <div className="text-center">

      <h2 className="text-4xl font-bold text-gray-500">
        🚀 Coming Soon
      </h2>

      <p className="text-gray-400 mt-4">
        New projects will be added here soon.
      </p>

    </div>

  </div>
)}
{selectedProject && (

<div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50">

<div className="bg-[#111827] rounded-xl p-6 w-4/5 max-w-5xl relative">

<button
className="absolute right-6 top-6 text-3xl"
onClick={()=>setSelectedProject(null)}
>
✖
</button>

<h2 className="text-2xl font-bold text-center mb-4">

{selectedProject==="jewellery"
?"Images Of Jewellery Website"
:"Images Of AI Dashboard"}

</h2>

<div className="flex justify-between items-center">

<button
className="text-4xl px-3"
onClick={()=>{

const images=
selectedProject==="jewellery"
?jewelleryImages
:dashboardImages;

setCurrentImage(
(currentImage-1+images.length)%images.length
);

}}
>
❮
</button>

<img

src={
selectedProject==="jewellery"
?jewelleryImages[currentImage]
:dashboardImages[currentImage]
}

className="rounded-xl w-[750px] h-[400px] object-contain"
/>

<button
className="text-4xl px-3"
onClick={()=>{

const images=
selectedProject==="jewellery"
?jewelleryImages
:dashboardImages;

setCurrentImage(
(currentImage+1)%images.length
);

}}
>
❯
</button>

</div>

<p className="text-center mt-5 text-gray-400">

Image

{currentImage+1}

of

{selectedProject==="jewellery"
?jewelleryImages.length

:dashboardImages.length}

</p>

</div>

</div>

)}
    </section>
  );
}

export default Projects;