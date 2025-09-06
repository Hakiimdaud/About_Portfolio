import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Option_To_Add_PROJECTS = () => {
    const [picture, setPicture] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [fulldescription, setfulldescription] = useState("");

    const navigate = useNavigate()

    const handleCreateData = () => {
        const formData = new FormData();

        formData.append("img", picture)
        formData.append("title", title)
        formData.append("description", description)
        formData.append("fulldescription", fulldescription)

        axios.post("http://localhost:9000/create/PROJECT", formData).then(() => {
            alert("You Added another Blog Post ");
            navigate("/PROJECTS")
        })
    }

    return (
        <div className='flex justify-center items-center h-screen ml-[7%]'>
            <div className='bg-blue-500 w-[60%] rounded-2xl p-10 grid grid-cols-2 gap-6'>
                <input onChange={(e) => setPicture(e.target.files[0])} className='w-full h-12 rounded-lg text-lg pl-3' type="file" required />
                <input value={title}  onChange={(e) => setTitle(e.target.value)} className='w-full h-12 rounded-lg text-lg pl-3' type="text" placeholder='Enter Your Title' required />
                <input value={description} onChange={(e) => setDescription(e.target.value)} className='w-full h-12 rounded-lg text-lg pl-3' type="text" placeholder='Enter Your description' required />
                <input value={fulldescription} onChange={(e) => setfulldescription(e.target.value)} className='w-full h-12 rounded-lg text-lg pl-3' type="text" placeholder='Enter Your maindescription' required />
                <button onClick={handleCreateData} className='bg-white w-80 py-2 rounded-lg text-gray-900 text-2xl ml-36 font-semibold'>Add Project</button>
            </div>
        </div>
    )
}

export default Option_To_Add_PROJECTS
