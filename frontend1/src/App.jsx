import {BrowserRouter,Routes,Route} from "react-router-dom";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import Cart from "./pages/Cart";
import OrderHistory from "./pages/OrderHistory";
import Checkout from "./pages/Checkout";

function App(){
  return (
    <BrowserRouter>
    <Navbar/>
       <Routes>
          <Route path='/' element={<Products/>}/>
          <Route path='/product/:id' element={<ProtectedRoute><ProductDetails/></ProtectedRoute>}/>
          <Route path="/login" element ={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path='/cart' element={<ProtectedRoute><Cart/></ProtectedRoute>}/>
          <Route path='/orders' element={<ProtectedRoute><OrderHistory/></ProtectedRoute>}/>
          <Route path="/checkout" element={<ProtectedRoute><Checkout/></ProtectedRoute>}
/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;