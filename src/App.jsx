import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/LandingPage/Landing';
import Menu from './pages/menu/Menu';
import About from './pages/about/About';
import Contact from './pages/contact/Contact';
import BlogTwoColumns from './pages/blogs/BlogTwoColumns';
import BlogOneColumn from './pages/blogs/BlogOneColumn';
import BlogSinglePost from "./pages/blogs/BlogSinglePost"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
  return (
<>
 <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/blogtwo" element={<BlogTwoColumns />} />
        <Route path="/blogone" element={<BlogOneColumn />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/singlepost" element={<BlogSinglePost/>}/>
      </Routes>
    </Router>
     <ToastContainer
        position="top-right"
        autoClose={3000}
      />
</>
    
   
  );
}

export default App;