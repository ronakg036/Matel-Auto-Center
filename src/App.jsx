import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, ScrollToTop } from './components';
import Home from './pages/Home';
import Products from './pages/Products';
import './App.css';
import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <Router>
      <div className='min-h-screen bg-dark'>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
        <ScrollToTop />
      </div>
    </Router>
  );
}

export default App;
