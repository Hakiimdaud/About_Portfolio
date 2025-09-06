// src/COMPONENTS/Header.jsx
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="bg-blue-600 shadow-md">
      <div className="max-w-7xl mx-auto px-10 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <Link to="/"><h1 className="text-3xl font-bold text-white">Abdihakiim A <span className="text-black">Daud</span></h1> </Link>

        {/* Navigation Links */}
        <div className="space-x-6">
          <Link to="/" className="text-white hover:text-blue-400 text-2xl font-bold ">Home</Link>
          <Link to="/BLOGS" className="text-white hover:text-blue-400 text-2xl font-bold ">Blogs</Link>
          <Link to="/PROJECTS" className="text-white hover:text-blue-400  text-2xl font-bold"> Projects</Link>
          <Link to="/CONTACTS" className="text-white hover:text-blue-400 text-2xl font-bold "> Contact</Link>
          <Link to="/optional" className="text-white hover:text-blue-400 text-2xl font-bold ">Option</Link>
        </div>
      </div>
    </div>
  );
}

export default Header;
