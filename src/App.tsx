import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import { Button } from './components/ui/button'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'

function App() {

  return (
    <BrowserRouter>
      <div className='border-b-2'>
        <div className='flex py-3 mx-30'>
          <h1 className="text-xl font-bold">!Halo Store</h1>
          <div className='ms-auto flex gap-2'>
            <Button variant={'default'}>
              <Link to="/">Home</Link>
            </Button>
            <Button>
              <Link to="/products">Products</Link>
            </Button>
            {/* <Button>
              <Link to="/cart">Cart</Link>
            </Button> */}
          </div>
        </div>
      </div>
      <div className='main-content border mx-30 mt-10 rounded-lg pb-10'>
          <div className='mx-3 border-b py-3'>
            <Routes>
              <Route path='/' element={<h2 className='text-2xl font-bold'>Home</h2>} />
              <Route path="/products" element={<h2 className='text-2xl font-bold'>Daftar Produk</h2>} />
              <Route path="/cart/:id" element={<h2 className='text-2xl font-bold'>Produk Detail</h2>} />
            </Routes>
          </div>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart/:id" element={<ProductDetail />} />
          </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
