import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/LandingPage/Landing';
import Menu from './pages/menu/Menu';
import About from './pages/about/About';
import Blog from './pages/blogs/Blog';
import Contact from './pages/contact/Contact';


function App() {
  return (
<>
 <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
</>
    
   
  );
}

export default App;