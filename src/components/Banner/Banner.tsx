import dots from  '../../assets/dots.svg'
import './Banner.css'
import apple from '../../assets/apple.svg'
import shopnow from '../../assets/shopnow.svg'
import iphone from '../../assets/iphone.svg'

const Banner = () => {
  return (
    <div className="banner-box">
        <img src={dots} className='scroll-section' />
        <img src={shopnow} className='shop-now-section' />
        <p className='discount-text'>Up to 10% off Voucher</p>
        <div className='ios-box'>
            <img src={apple} alt='apple-logo' className='apple-logo'/>
            <p className='apple-text'>iPhone 14 Series</p>
        </div>
        <img src={iphone} className='iphone' alt='iphone-image'/>
    </div>
  )
}

export default Banner;