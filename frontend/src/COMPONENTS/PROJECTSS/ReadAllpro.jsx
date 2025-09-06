import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';

function ReadAllProjects() {

    const [singleData, setSingleData] = useState([]);
    const params = useParams();

    const HandleReadSingleData = () => {
        axios.get(`http://localhost:9000/readSingle/PROJECT/${params.id}`).then((res) => {
            setSingleData(res.data);
        })

    }

    useEffect(() => {
        HandleReadSingleData();
    },);



    return (
        <div>
        <div className='flex justify-center mt-10'>
            {
                singleData.map((item) => {
                    return (
                        <div className='px-40'>
                            <img className='rounded-t-lg w-full h-[400px] object-cover' src={`http://localhost:9000/allImages/${item.picture}`} alt={item.title} />
                            <div className='px-4 py-2'>
                                <h1 className='text-2xl font-bold '>{item.title}</h1>
                                <p className='mt-2'>{item.fulldescription}</p>
                            </div>
                        </div>
                    )
                })
            }

        </div>
            <Link to={"/PROJECTS"}><button className='bg-blue-500 text-white px-10 py-2 rounded-lg font-semibold  ml-[43%] mt-10 mb-10'>Backto Projects</button></Link>
        
        </div>
    )
}

export default ReadAllProjects
