import { useNavigate } from "react-router-dom"
import CartItemCard from "../CartItemCard/CartItemCard"
import { InputBox, OutlineButton, OutlineButtonText, PrimaryButton, PrimaryButtonText } from "../constants/Constants.Styles"
import { Typography } from "../Typography/Text.Styles"
import './CartSection.css'
import Footer from "../Footer/Footer"

const CartSection = () => {

    const navigate = useNavigate()
    const handleClick = () => {
        navigate('/checkout')
    } 

  return (
    <>
        <div className="cart-section-container">
            <div className="product-section">
                <div className="products-list-box">
                    <div className="cart-header">
                        <div className="header-div">
                            <Typography>Product</Typography>
                            <Typography className="headers-text">Price</Typography>
                            <Typography className="headers-text2">Quantity</Typography>
                            <Typography>Subtotal</Typography>
                        </div>
                    </div>
                    <CartItemCard />
                    <CartItemCard />
                </div>
                <div className="buttons-list-box">
                    <OutlineButton>
                        <OutlineButtonText>Return To Shop</OutlineButtonText>
                    </OutlineButton>
                    <OutlineButton>
                        <OutlineButtonText>Update Cart</OutlineButtonText>
                    </OutlineButton>
                </div>
            </div>
            <div className="details-section">
                <div className="coupon-section">
                    <InputBox placeholder="Coupon Code" className="inputbox-text" />
                    <PrimaryButton>
                        <PrimaryButtonText>Apply Coupon</PrimaryButtonText>
                    </PrimaryButton>
                </div>
                <div className="total-section">
                    <p className="total-text">Cart Total</p>
                    <div className="detail-box">
                        <Typography>Subtotal:</Typography>
                        <Typography>$1750</Typography>
                    </div>
                    <p className="line"></p>
                    <div className="detail-box">
                        <Typography>Shipping:</Typography>
                        <Typography>Free</Typography>
                    </div>
                    <p className="line"></p>
                    <div className="detail-box">
                        <Typography>Total:</Typography>
                        <Typography>$1750</Typography>
                    </div>
                    <div className="proceed-div">
                        <PrimaryButton onClick={handleClick} className="proceed-button">
                            <PrimaryButtonText>Proceed to checkout</PrimaryButtonText>
                        </PrimaryButton>
                    </div>
                    
                </div>
            </div>
        </div>
        <div className="footer-div">
            <Footer />
        </div>
    </>

  )
}

export default CartSection