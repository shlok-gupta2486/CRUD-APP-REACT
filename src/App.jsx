import { BrowserRouter,Route,Routes } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import Home from "./pages/Home"
import CreateUser from "./pages/CreateUser"
import EditUser from "./pages/EditUser"
import AllUser  from "./pages/AllUser"
import Navbar from "./Components/Navbar"
const App = () => {
  return (
    <BrowserRouter>
      <Navbar/>
      <Toaster/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/create" element={<CreateUser/>}/>

        <Route path="/all" element={<AllUser/>}/>

        <Route path="/edit/:id" element={<EditUser/>}/>
      
      </Routes>
    </BrowserRouter>
  );
};

export default App