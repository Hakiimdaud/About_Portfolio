import { Link } from 'react-router-dom'

const OptonaL_AddOPost = () => {
    return (
        <div>
            <div className='pb-6'>
            <h1 className="text-center font-bold text-5xl mb-6 mt-36 text-blue-500">Welcome the Place You Create Post <br /> Add a Blogs And Add Projects </h1>
            <p className="text-center text-lg w-[70%] mx-auto mb-4"> Here you can <span className="font-bold text-blue-500">add Blogs</span> to share your ideas, insights, and updates with your audience. Blogs allow you to express your thoughts, write articles, and keep your readers informed about topics you are passionate about.
            </p>

            <p className="text-center text-lg w-[70%] mx-auto"> You can also <span className="font-bold text-blue-500">add Projects</span> to showcase your work, track progress, and highlight your achievements. Projects help you organize your tasks and demonstrate your skills in a clear and professional way.
            </p>
            </div>

            <div className='flex justify-center items-center space-x-10 mt-4 mb-24'>
                <Link to="/optionAddBlog">
                    <button className='bg-blue-500 px-14 py-2 text-white text-2xl rounded-lg font-bold'>Add Blog</button>
                </Link>
                <Link to="/optionAddProject">
                    <button className='bg-blue-500 px-14 py-2 text-white text-2xl rounded-lg font-bold'>Add Project</button>
                </Link>
            </div>
        </div>
    )
}

export default OptonaL_AddOPost