import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handlePostData = () => {
    axios
      .post("http://localhost:9000/create/CONTACT", {
        "name":name,
        "email":email,
        "address":address,
        "gender":gender,
        "message":message
      })
      .then(() => {
        alert("✅ Success: new contact registered");
        navigate("/AllContact"); // halka route sax ku qor
      })
      .catch((err) => {
        console.error(err);
        alert("❌ Failed to register contact");
      });
  };

  return (
    <div>
      <div className="text-center my-10 mt-20" >
        <h1 className="text-center font-bold text-5xl mb-6 mt-36 text-blue-500">Welcome the Place You Send your Opinion </h1>

        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Have questions, ideas, or just want to say hello?
          I’d love to hear from you! Please fill out the form below with your details and message,
          and I’ll get back to you as soon as possible.
        </p>
      </div>
      <div className="flex justify-center items-center h-screen ml-[7%] -mt-28">
        <div className="bg-blue-500 w-[60%] rounded-2xl p-10 grid grid-cols-2 gap-6">
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full h-12 rounded-lg text-lg pl-3" type="text" placeholder="Enter Name" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-12 rounded-lg text-lg pl-3" type="email" placeholder="Enter Email" />
          <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full h-12 rounded-lg text-lg pl-3" type="text" placeholder="Enter Address" />
          <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full h-12 rounded-lg text-lg pl-3">
            <option value="">Choose your Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="w-full h-12 rounded-lg text-lg pl-3 col-span-2" type="text" placeholder="Enter Your Opinion" />

          <div className="col-span-2 flex justify-center">
            <button type="button" onClick={handlePostData} className="bg-white px-12 py-3 rounded-lg text-black font-semibold hover:bg-gray-200">Confirm To Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
