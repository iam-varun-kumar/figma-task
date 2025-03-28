import { Route, Routes} from "react-router-dom"
import HomePage from "./pages/HomePage"
import CartPage from "./pages/CartPage"
import CheckoutPage from "./pages/CheckoutPage"
import ProductPage from "./pages/ProductPage"
import Header from "./components/Header/Header"
import TopHeader from "./components/TopHeader/TopHeader"

function App() {

  return (
    <>
      <TopHeader />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path='/cart' element={<CartPage />} />
        <Route path='/checkout' element={<CheckoutPage />} />
        <Route path='/product' element={<ProductPage />} />
      </Routes>
    </>
  )
}

export default App
