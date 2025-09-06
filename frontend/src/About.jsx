// About.jsx
import React from 'react';
import project1 from '../src/img profile/hakim.jpg'; // ku dar sawirrada saxda ah
import project2 from '../src/img profile/hakim.jpg';
import project3 from '../src/img profile/hakim.jpg';

const About = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold text-center text-blue-500 mb-8">
        About This Platform
      </h1>

      <p className="text-lg text-gray-700 mb-4">
        This platform allows you to manage and share your <span className="font-semibold">Blogs</span> 
        and <span className="font-semibold">Projects</span> with ease. Organize your ideas, showcase your work, 
        and engage with your audience effectively.
      </p>

      <p className="text-lg text-gray-700 mb-8">
        With <span className="font-semibold">Blogs</span>, you can write articles, provide updates, 
        and share insights. With <span className="font-semibold">Projects</span>, you can present your work, 
        track progress, and highlight accomplishments professionally.
      </p>

      {/* Portfolio Section */}
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Portfolio</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="overflow-hidden rounded-lg shadow-lg">
          <img src={project1} alt="Project 1" className="w-full h-60 object-cover transform hover:scale-105 transition duration-300" />
        </div>
        <div className="overflow-hidden rounded-lg shadow-lg">
          <img src={project2} alt="Project 2" className="w-full h-60 object-cover transform hover:scale-105 transition duration-300" />
        </div>
        <div className="overflow-hidden rounded-lg shadow-lg">
          <img src={project3} alt="Project 3" className="w-full h-60 object-cover transform hover:scale-105 transition duration-300" />
        </div>
      </div>
    </div>
  );
}

export default About;
