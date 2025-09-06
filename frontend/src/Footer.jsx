import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-blue-500 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* About Section */}
        <div>
          <h2 className="text-2xl font-bold">
            AbdiHakiim <span className="font-bold text-black">Daud</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed">
            Hi, I'm <span className="text-black font-medium">Abdihakim Daud</span>, a passionate front-end developer who enjoys creating beautiful and functional websites using modern tools like <span className="font-medium">React</span> and <span className="font-medium">Tailwind CSS</span>. Feel free to reach out via the form or contact me directly.
          </p>
        </div>

        {/* Pages Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Pages</h2>
          <div className="flex flex-col space-y-1">
            <Link to="/" className="text-white hover:text-blue-400 font-bold">Home</Link>
            <Link to="/BLOGS" className="text-white hover:text-blue-400 font-bold">Blogs</Link>
            <Link to="/PROJECTS" className="text-white hover:text-blue-400 font-bold">Projects</Link>
          </div>
        </div>

        {/* Information Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Information</h2>
          <div className="flex flex-col space-y-1">
            <Link to="/PROJECTS" className="text-white hover:text-blue-400 font-bold">Projects</Link>
            <Link to="/CONTACTS" className="text-white hover:text-blue-400 font-bold">Contact</Link>
            <Link to="/optional" className="text-white hover:text-blue-400 font-bold">Option</Link>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center text-sm text-gray-200 mt-10">
        © {new Date().getFullYear()} AbdiHakiim Daud. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
