import { Route, Routes } from "react-router-dom"
import Add_BLOG from "./COMPONENTS/BLOGS/Add_BLOG.JSX"
import ReadAll from "./COMPONENTS/BLOGS/Read_All"
import Add_PROJECTS from "./COMPONENTS/PROJECTSS/AddProjects"
import ReadAllProjects from "./COMPONENTS/PROJECTSS/ReadAllpro"
import Header from "./Header"
import Home from "./Home"
import Contact from "./COMPONENTS/CONTACTS/contacts"
import Read from "./COMPONENTS/CONTACTS/GetData"
import Footer from "./Footer"
import Option_To_Add_BLOGS from "./Adding_a_Post/OptionToAddBlogs"
import Option_To_Add_PROJECTS from "./Adding_a_Post/OptionToAddProjects"
import OptonaL_AddOPost from "./Adding_a_Post/AddMorePOst"
import About from "./About"

function App() {
  return <div>
    < Header />

  
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/BLOGS" element={<Add_BLOG />} />
    <Route path="/view/:id" element={<ReadAll/>} />
    <Route path="/PROJECTS" element={<Add_PROJECTS/>} />
    <Route path="/viewProject/:id" element={<ReadAllProjects/>} />
    <Route path="/CONTACTS" element={<Contact/>} />
    <Route path="/AllContact" element={<Read/>} />
    <Route path="/optionAddBlog" element={< Option_To_Add_BLOGS />}/>
    <Route path="/optionAddProject" element={< Option_To_Add_PROJECTS />}/>
    <Route path="/optional" element={< OptonaL_AddOPost />}/>
    <Route path="/about" element={< About />}/>
  
  </Routes>
  < Footer/>
  </div>
  
}
export default App