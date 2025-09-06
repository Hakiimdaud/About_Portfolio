import React, { useEffect, useState } from "react";
import axios from "axios"
import { Link } from "react-router-dom";
function Add_PROJECTS() {


  const [data, setData] = useState([]);

  const handleReadData = () => {
    axios.get("http://localhost:9000/read/PROJECT").then((res) => {
      setData(res.data);
    })
  }

  useEffect(() => {
    handleReadData()
  }, [])

  return (
    <div>
      <h1 className="text-center font-bold text-5xl mb-6 mt-40 text-blue-500">Welcome To My Projects</h1>
      <p className="text-center text-lg  w-[70%] mx-auto">My blog focuses on the exciting world of technology, exploring the latest innovations, trends, and tools that shape our digital future. It covers a wide range of topics including software development, artificial intelligence, gadgets, and emerging tech solutions that impact our daily lives. The purpose of this blog is to make complex technology simple and accessible, while inspiring readers to stay curious, adapt to change, and embrace the opportunities that modern technology provides.</p>
    <div className="grid grid-cols-3 gap-20 justify-center items-center px-20 mt-20 mb-10">
      {
        data.map((item) => {
          return (
            <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden w-full max-w-sm">
              {/* Image */}
              <img
                src={`http://localhost:9000/allImages/${item.picture}`}
                alt="Blog Title"
                className="w-full h-56 object-cover"
              />

              {/* Content */}
              <div className="p-5">

                <h3 className="text-xl font-semibold mt-2 text-gray-900 text-center">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm mt-2">
                  {item.description}
                </p>
                <Link to={`/viewProject/${item._id}`}>
                  <button className="mt-4 inline-flex items-center font-medium bg-blue-500 px-10 rounded-lg text-white ml-16">
                    View All <span className="ml-1"></span>
                  </button>
                </Link>
              </div>
            </div>
          )
        })
      }

    </div>
    </div>
  );
};



export default Add_PROJECTS