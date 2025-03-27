import CartSection from "../components/CartSection/CartSection";
import Header from "../components/Header/Header";
import RoadmapCart from "../components/Roadmap/RoadmapCart";
import TopHeader from "../components/TopHeader/TopHeader";


const CartPage = () => {
  return (
    <>
        <TopHeader />
        <Header />
        <RoadmapCart />
        <CartSection />
    </>
  )
}

export default CartPage;