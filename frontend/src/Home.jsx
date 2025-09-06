// src/pages/Home.jsx
import { Link } from "react-router-dom";
import image from "../src/img profile/hakim.jpg"
export default function Home() {
  return (
    <div>
      <div className="flex flex-col md:flex-row items-center justify-between min-h-screen px-20 md:px-20 bg-white">
        {/* Left Section */}
        <div className="max-w-xl space-y-5 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-500 ">Abihakiim A <span className=" text-black">Daud</span></h1>
          
          <p className="text-gray-700 text-lg ">
            Hi, I'm  <span className="text-blue-600 font-medium">Abdihakim Daud</span>, a passionate front-end developer who enjoys creating beautiful and functional websites using modern tools like <span className="font-medium">React</span> and <span className="font-medium">Tailwind CSS</span>. Feel free to reach out via the form or contact me directly.</p>

          {/* Social Icons */}
      <div className="flex space-x-3 justify-center md:justify-start text-2xl ">
      {/* Facebook */}
      <a
        href="https://www.facebook.com/yourprofile"
        target="_blank"
        rel="noopener noreferrer"
        title="Facebook"
      >
        <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/facebook.svg" alt="Facebook" className="w-8 h-6 " />
      </a>

      {/* Twitter */}
      <a
        href="https://twitter.com/yourprofile"
        target="_blank"
        rel="noopener noreferrer"
        title="Twitter"
      >
        <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/twitter.svg" alt="Twitter" className="w-8 h-6 " />
      </a>

      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/yourprofile"
        target="_blank"
        rel="noopener noreferrer"
        title="LinkedIn"
      >
        <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/linkedin.svg" alt="LinkedIn" className="w-8 h-6" />
      </a>

      {/* GitHub */}
      <a
        href="https://github.com/yourprofile"
        target="_blank"
        rel="noopener noreferrer"
        title="GitHub"
      >
        <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/github.svg" alt="GitHub" className="w-8 h-6" />
      </a>

      {/* Instagram */}
      <a
        href="https://www.instagram.com/king____ziyech_10?igsh=c3A0cWVjd3RwaDRx&utm_source=qr "
        target="_blank"
        rel="noopener noreferrer"
        title="Instagram"
      >
        <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/instagram.svg" alt="Instagram" className="w-8 h-6" />
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/+252614855958"
        target="_blank"
        rel="noopener noreferrer"
        title="WhatsApp"
      >
        <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/whatsapp.svg" alt="WhatsApp" className="w-8 h-6" />
      </a>
    </div>

          {/* Button */}
          <Link to={"/about"}>
          <button className="px-10 py-3 rounded-lg bg-blue-500 text-white font-medium mt-10">
            See More
          </button>
          </Link>
        </div>

        {/* Right Section (Profile Image) */}
        <div className="mt-10 md:mt-0">
          <img src={image} alt="Profile" className="w-72 h-72 rounded-full border-4 border-blue-500 object-cover" />
        </div>
      </div>
    </div>
  );
}
