import { InputBox, PrimaryButton, PrimaryButtonText } from "../constants/Constants.Styles";
import { Typography } from "../Typography/Text.Styles";
import './BillingDetails.css'
import InputLabelBox from "./InputLabelBox";
import cards from '../../assets/cards.svg'
import LCD from '../../assets/lcd-monitor.svg'
import gamepad from '../../assets/gamepad.svg'
import Footer from "../Footer/Footer";


const BillingDetails = () => {
  return (
    <>
        <div className="billing-details-box">   
            <div className="form-section">
                <InputLabelBox fieldName="First Name*"/>
                <InputLabelBox fieldName="Company Name"/>
                <InputLabelBox fieldName="Street Address*"/>
                <InputLabelBox fieldName="Apartment, floor, etc. (optional)"/>
                <InputLabelBox fieldName="Town/City*"/>
                <InputLabelBox fieldName="Phone Number*"/>
                <InputLabelBox fieldName="Email Address*"/>
            </div>
            <div className="agree-section">
                <input type="checkbox" checked className="check-box" ></input>
                <Typography className="text">Save this information for faster check-out next time</Typography>
            </div>
        </div>
        <div className="billing-section">
            <div className="items-list-checkout">
                <div className="billing-item-div">
                    <img src={LCD} alt='img' className="product-image"/>
                    <div className="billing-item-des">
                        <Typography className="text">LCD Monitor</Typography>
                        <Typography className="text">$650</Typography>
                    </div>
                </div>
                <div className="billing-item-div">
                    <img src={gamepad} alt='img' className="product-image"/>
                    <div className="billing-item-des">
                        <Typography className="text">H1 GamePad</Typography>
                        <Typography className="text">$1100</Typography>
                    </div>
                </div>
            </div>
            <div className="checkout-total-section">
                <div className="amount-div">
                    <div className="total-amount-div">
                        <Typography>Subtotal:</Typography>
                        <Typography>$1750</Typography>
                    </div>
                    <div className="checkout-line"></div>
                    <div className="total-amount-div">
                        <Typography>Shipping:</Typography>
                        <Typography>Free</Typography>
                    </div>
                    <div className="checkout-line"></div>
                </div>
                <div className="total-amount-div">
                    <Typography>Total:</Typography>
                    <Typography>$1750</Typography>
                </div>
            </div>
            <div className="bank-section">
                <div className="bank-div">
                    <input type="radio" className="radio-button" name="payment-mode"/>
                    <Typography className="text">Bank</Typography>
                </div>
                <img src={cards} alt='type' className="types" />
            </div>
            <div className="cash-section">
                <input type="radio" className="radio-button" name="payment-mode"/>
                <Typography className="text">Cash on delivery</Typography>
            </div>
            <div className="coupon-section-checkout">
                <InputBox placeholder="Coupon Code" className="input-box-text">
                </InputBox>
                <PrimaryButton>
                    <PrimaryButtonText>Apply Coupon</PrimaryButtonText>
                </PrimaryButton>
            </div>
            <PrimaryButton className="order-button">
                <PrimaryButtonText>Place Order</PrimaryButtonText>
            </PrimaryButton>
        </div>
        <div className="checkout-footer">
            <Footer />
        </div>
    </>

  )
}

export default BillingDetails;