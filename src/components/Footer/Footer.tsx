import './Footer.css'
import copyright from '../../assets/copyright.svg'
import send from '../../assets/send.svg'
import facebook from '../../assets/facebook-icon.svg'
import twitter from '../../assets/twitter-icon.svg'
import instagram from '../../assets/insta-icon.svg'
import linkedin from '../../assets/linkedin-icon.svg'
import qrcode from '../../assets/qrcode.svg'
import playstore from '../../assets/playstore.svg'
import appstore from '../../assets/appstore.svg'

const Footer = () => {
  return (
    <div className='container'>
        <div className='box1'>
            <div className="div-1">
                <div className='logo-section'>
                    <div className='logo-under-section'>
                        <p className='logo-footer'>Exclusive</p>
                        <p className='subscribe'>Subscribe</p>  
                    </div>
                    <p className='offer-text'>Get 10% off your first order</p>
                </div>
                <div className='email-div'>
                    <input type='email' placeholder='Enter your email' className='email-text' />
                    <div className='send-img-div'>
                        <img src={send} className='send-img'></img>
                    </div>
                </div>
            </div>
            <div className="div-2">
                <p className='support-text'>Support</p>
                <div className='address-div'>
                    <div className="address-text">Vyapam Chowk, MP Nagar, Bhopal, Madhya Pradesh
                    Pin - 462022</div>
                    <div className="p-text">exclusive.stores@gmail.com</div>
                    <div className="p-text">+91 - 9998887777</div>
                </div>

            </div>
            <div className="div-3">
                <p className='account-text'>Account</p>
                <div className='account-div'>
                    <p className="account-p">My Account</p>
                    <p className="account-p">Login / Register</p>
                    <p className="account-p">Cart</p>
                    <p className="account-p">Wishlist</p>
                    <p className="account-p">Shop</p>
                </div>
            </div>
            <div className="div-4">
                <p className='quick-link'>Quick Link</p>
                <div className='quick-link-div'>
                    <p className='quick-link-p'>Privacy Policy</p>
                    <p className='quick-link-p'>Terms of Use</p>
                    <p className='quick-link-p'>FAQ</p>
                    <p className='quick-link-p'>Contact</p>
                </div>

            </div>
            <div className="div-5">
                <div className='downlaod-section'>
                    <p className='download-text'>Download App</p>
                    <div className='qr-seciton-div'>
                        <p className='qr-section-text'>Save $3 with App New User Only</p>
                        <div className='app-store-div'>
                            <img src={qrcode} alt='qrcode' className='qr-scan-code'/>
                            <div className='store-section'>
                                <img src={playstore} alt='play-store' className='stores'/>
                                <img src={appstore} alt='apple-store' className='stores'/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='socialmedia-section'>
                    <img src={facebook} alt="facebook" className='icon' />
                    <img src={twitter} alt="twitter" className='icon' />
                    <img src={instagram} alt="instagram" className='icon' />
                    <img src={linkedin} alt="linkedin" className='icon' />
                </div>
            </div>
        </div>
        <div className='box2'>
            <div className='underline-div'>
                <div className='underline'>
                </div>
            </div>
            <div className='copyright-box'>
                <div className='copyright-textbox'>
                    <img className='copyright-image' src={copyright}/>
                    <p className='copyright-text'>Copyright 2024. All right reserved</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer;