import './ProductSection.css'
import mainImage from '../../assets/main-game-product.svg'
import img1 from '../../assets/img1.svg'
import img2 from '../../assets/img2.svg';
import img3 from '../../assets/img3.svg'
import img4 from '../../assets/img4.svg'
import ratings from '../../assets/ratings.svg'
import colorChange from '../../assets/color-change.svg'
import wishlist from '../../assets/wishlist.svg'
import freeDelivery from '../../assets/delivery-icon.svg'
import { PrimaryButtonText } from '../constants/Constants.Styles';
import returnImg from '../../assets/Icon-return.svg'
import TitleCard from '../cards/TitleCard';
import ItemCard from '../cards/ItemCard';
import { relatedItems } from '../../data';
import Footer from '../Footer/Footer';

const ProductSection = () => {
  return (
    <>
        <div className='img-1'>
            <img src={img1} alt='img-1'/>
        </div>
        <div className='img-2'>
            <img src={img2} alt='img-1'/>
        </div>
        <div className='img-3'>
            <img src={img3} alt='img-1'/>
        </div>
        <div className='img-4'>
            <img src={img4} alt='img-1'/>
        </div>
        <div className='main-image-div'>
            <img src={mainImage} alt='main-image' className='main-image' />
        </div>
        <p className='product-name-text'>Havic HV G-92 Gamepad</p>
        <div className='ratings-section-div'>
            <img src={ratings} alt='ratings' className='ratings' />
            <div className='stock-section'>
                <p className='stock-line'></p>
                <p className='stock-text'>In Stock</p>
            </div>
        </div>
        <p className='product-price'> $192.00</p>
        <p className='product-description'>PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.</p>
        <p className='underline-product'></p>
        <div className='colors-div'>
            <p className='colours-text'>Colours:</p>
            <img src={colorChange} alt='colours' className='select-colors'></img>
        </div>
        <div className='sizes-div'>
            <p className='colours-text'>Size:</p>
            <div className='sizes-section'>
                <div className='single-size-box'>
                    <p className='size-text'>XS</p>
                </div>
                <div className='single-size-box'>
                    <p className='size-text'>S</p>
                </div>
                <div className='selected-size-box'>
                    <p className='selected-size-text'>M</p>
                </div>
                <div className='single-size-box'>
                    <p className='size-text'>L</p>
                </div>
                <div className='single-size-box'>
                    <p className='size-text'>XL</p>
                </div>
            </div>
        </div>
        <div className='qty-section-div'>
            <div className='minus-div qty-box'>
            <p className='qty-text'>-</p>
            </div>
            <div className='qty-div qty-box'>
                <p className='qty-text'>2</p>
            </div>
            <div className='plus-div qty-box'>
                <p className='qty-text qty-plus-text'>+</p>
            </div>
        </div>
        <div className='wishlist-div-section qty-box'>
            <img src={wishlist} alt='wishlit' className='wish-list-img'/>
        </div>
        <div className='buy-now-button'>
            <PrimaryButtonText>Buy Now</PrimaryButtonText>
        </div>
        <div className='delivery-div'>
            <div className='free-delivery'>
                <img src={freeDelivery} alt='free' className='free-delivery-img' />
                <div className='free-delivery-text-div'>
                    <p className='free-text'>Free Delivery</p>
                    <p className='free-text-2'>Enter your postal code for Delivery Availability</p>
                </div>
            </div>
            <p className='underline-delivery'></p>
            <div className='return-delivery'>
                <img src={returnImg} alt='return' className='return-delivery-img' />
                <div className='return-delivery-text-div'>
                    <p className='return-text'>Return Delivery</p>
                    <p className='return-text-2'> Free 30 Days Delivery Returns. Details</p>
                </div>
            </div>
        </div>
        <div className='related-items-div'>
            <TitleCard title='Related Items'/>
            <div className='related-items-section'>
                {
                    relatedItems.map((card) => <ItemCard card={card}/>)
                }
            </div>
        </div>
        <div className='product-footer'>
            <Footer />
        </div>
    </>
    
  )
}

export default ProductSection;