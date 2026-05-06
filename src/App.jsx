import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, ScrollToTop } from './components';
import Home from './pages/Home';
import Products from './pages/Products';
import './App.css';
import ProductDetail from './pages/ProductDetail';
import ContactPage from './pages/Contact';

function App() {
  return (
    <Router>
      <div className='app-shell min-h-screen bg-dark text-white'>
        <div className='pointer-events-none fixed inset-0 -z-10 opacity-80'>
          <div className='absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-primary/15 via-transparent to-transparent' />
          <div className='absolute left-[-8rem] top-32 h-72 w-72 rounded-full bg-primary/10 blur-3xl' />
          <div className='absolute right-[-6rem] top-1/3 h-80 w-80 rounded-full bg-secondary/10 blur-3xl' />
          <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.04),transparent_24%)]' />
        </div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
        <ScrollToTop />
      </div>
    </Router>
  );
}

export default App;
