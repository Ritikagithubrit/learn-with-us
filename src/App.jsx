import Navbar from "./component/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./component/Home";
import Programming from "./component/Programming";
import Placement from "./component/Placement";
import PlacementRegister from "./component/PlacementRegister";
import FreeDemo from "./component/FreeDemo";
import DataStructure from "./component/DataStructure";
import WebDevelopment from "./component/WebDevelopment";
import ExploreCourses from "./component/ExploreCourses";
import BackendDevelopment  from "./component/BackendDevelopment";
import ReactFrontend from "./component/ReactFrontend";
import PythonDevelopment from "./component/PythonDevelopment";
import JavaFullStack from "./component/JavaFullStack";
import Contact from "./component/Contact";
import BTechProgram from "./component/BTechProgram";
import BeginnerProgram from "./component/BeginnerProgram";
import ProfessionalProgram from "./component/ProfessionalProgram";



function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/programming" element={<Programming />} />
        <Route path="/free-demo" element={<FreeDemo />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/placements" element={<Placement />} />
        <Route path="/placement-register" element={<PlacementRegister />} />

        {/* Courses Main Page */}
        <Route path="/courses" element={<ExploreCourses />} />

        {/* Course Detail Pages */}
        <Route path="/courses/programming" element={<Programming />} />
        <Route path="/courses/placement" element={<Placement />} />
        <Route path="/courses/web" element={<WebDevelopment />} />
        <Route path="/courses/ds" element={<DataStructure />} />
        <Route path="/courses/backend" element={<BackendDevelopment/>} />

        <Route path="/courses/react" element={<ReactFrontend/>} />
          <Route path="/courses/python" element={<PythonDevelopment/>} />
        <Route path="/courses/java" element={<JavaFullStack/>} />
 <Route path="/btech-program" element={<BTechProgram />} />
<Route path="/beginner-program" element={<BeginnerProgram />} />
<Route path="/professional-program" element={<ProfessionalProgram />} />



        {/* Optional Alternative Route */}
        <Route path="/explore-courses" element={<ExploreCourses />} />
      </Routes>
    </>
  );
}

export default App;
