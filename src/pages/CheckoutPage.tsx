import BillingDetails from "../components/Billing/BillingDetails";
import RoadmapCheckout from "../components/Roadmap/RoadmapCheckout";
import { HeadingText, HeadingTextBox } from "../components/Typography/Text.Styles";


const CheckoutPage = () => {

  return (
    <>
        <RoadmapCheckout />
        <HeadingTextBox>
            <HeadingText>Billing Details</HeadingText>
        </HeadingTextBox>
        <BillingDetails />
    </>
    
  )
}

export default CheckoutPage;