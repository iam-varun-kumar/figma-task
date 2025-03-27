import BillingDetails from "../components/Billing/BillingDetails";
import Header from "../components/Header/Header";
import RoadmapCheckout from "../components/Roadmap/RoadmapCheckout";
import TopHeader from "../components/TopHeader/TopHeader";
import { HeadingText, HeadingTextBox } from "../components/Typography/Text.Styles";


const CheckoutPage = () => {

  return (
    <>
        <TopHeader />
        <Header />
        <RoadmapCheckout />
        <HeadingTextBox>
            <HeadingText>Billing Details</HeadingText>
        </HeadingTextBox>
        <BillingDetails />
    </>
    
  )
}

export default CheckoutPage;