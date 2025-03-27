import Header from "../components/Header/Header";
import ProductSection from "../components/product/ProductSection";
import RoadmapProduct from "../components/Roadmap/RoadmapProduct";
import TopHeader from "../components/TopHeader/TopHeader";

const ProductPage = () => {

  return (
    <>
        <TopHeader />
        <Header />
        <RoadmapProduct />
        <ProductSection />
    </>
  )
}

export default ProductPage;