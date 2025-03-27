import './HomeSection.css'
import { flashSales,bestSellingProducts, categories } from '../../data'
import ItemCard from '../cards/ItemCard'
import TitleCard from '../cards/TitleCard'
import { HeadingText } from '../Typography/Text.Styles'
import timer from '../../assets/timer.svg'
import Arrows from '../cards/Arrows'
import playstation from '../../assets/playstation.svg'
import { PrimaryButton, PrimaryButtonText } from '../constants/Constants.Styles'
import psShopNow from '../../assets/ps-shopnow.svg'
import womanWithHat from '../../assets/woman-with-hat.svg'
import womenCollection from '../../assets/women-collection.svg'
import speakers from '../../assets/speakers-three.svg'
import speakersText from '../../assets/speakers-text.svg'
import perfumes from '../../assets/gucci-perfumes.svg'
import perfumeText from '../../assets/perfume-text.svg'
import truck from '../../assets/fast-truck.svg'
import customer from '../../assets/customer.svg'
import shield from '../../assets/shield.svg'
import jbl from '../../assets/jbl-speaker.svg' 
import musicTimer from '../../assets/music-timer.svg'
import CategoryCard from '../cards/CategoryCard'
import Footer from '../Footer/Footer'

const HomeSection = () => {
  return (
    <>
        <div className="flash-sales-section">
            <div className='flash-sales-header-div'>
                <div className='flash-sales-header'>
                    <div className='flash-sales-title'>
                        <TitleCard title="Today's" />
                        <HeadingText>Flash Sales</HeadingText>
                    </div>
                    <img src={timer} alt='timer' className='flash-sales-timer' />
                </div>
                <Arrows />
            </div>
            <div className='flash-sales-items-div'>
                {
                    flashSales.map((product) => <ItemCard card={product} />)
                }
            </div>
        </div>
        <PrimaryButton className='view-all-products-button'>
            <PrimaryButtonText>View All Products</PrimaryButtonText>
        </PrimaryButton>
        <div className='break-line'/>
        <div className='browse-by-ctgry-div'>
            <div className='browse-ctgry-header'>
                <div className='browse-ctgry-title-div'>
                    <TitleCard title='Categories' />
                    <p className='browse-ctgry-text'>Browse By Category</p>
                </div>
                <Arrows />
            </div>
            <div className='ctgry-section'>
                {
                    categories.map((category) => <CategoryCard category={category} />)
                }
            </div>
        </div>
        <div className='best-products-div'>
            <div className='best-prdt-header'>
                <div className='browse-ctgry-title-div'>
                    <TitleCard title='This Month' />
                    <p className='browse-ctgry-text'>Best Selling Products</p>
                </div>
                <PrimaryButton>
                    <p className='view-all-button'>View All</p>
                </PrimaryButton>
            </div>
            <div className='flash-sales-items-div'>
                {
                    bestSellingProducts.map((product) => <ItemCard card={product} />)
                }
            </div>
        </div>
        <div className='music-banner-div'>
            <img src={jbl} alt='JBL' className='music-speaker-img' />
            <p className='music-text'>Enhance Your Music Experience</p>
            <img src={musicTimer} className='music-timer' alt='music-timer'/>
            <div className='music-buy-now'>
                <p className='music-buy-now-text'>Buy Now!</p>
            </div>
        </div>
        <div className='explore-products-div'>
            <div className='explore-products-section'>
                <div className='browse-ctgry-header'>
                    <div className='browse-ctgry-title-div'>
                        <TitleCard title='Our Products' />
                        <p className='browse-ctgry-text'>Explore Our Products</p>
                    </div>
                    <Arrows />
                </div>
                <div className='explore-products-list'>
                    <div className='flash-sales-items-div'>
                        {
                            flashSales.map((product) => <ItemCard card={product} />)
                        }
                    </div>
                    <div className='flash-sales-items-div'>
                        {
                            bestSellingProducts.map((product) => <ItemCard card={product} />)
                        }
                    </div>
                </div>
            </div>
            <PrimaryButton>
                <PrimaryButtonText>View All Products</PrimaryButtonText>
            </PrimaryButton>
        </div>
        <div className='new-arrivals-div'>
            <div className='browse-ctgry-title-div'>
                <TitleCard title='Featured' />
                <p className='browse-ctgry-text'>New Arrival</p>
            </div>
            <div className='new-arrivals-section'>
                <div className='playstation-div'>
                    <div className='playstation-details-section'>
                        <div className='playstation-name-div'>
                            <p className='playstation-text'>PlayStation 5</p>
                            <p className='playstation-des'>Black and White version of the PS5 coming out on sale.</p>
                        </div>
                        <img src={psShopNow} alt='shopnow' />
                    </div>
                    <img src={playstation} alt='playstation' className='playstation-img'/>
                </div>
                <div className='womens-collections-div'>
                    <div className='womens-section'>
                        <img src={womanWithHat} alt='women-with-hat' className='womanhat-img' />
                        <img src={womenCollection} alt='women' className='women-collection'/>
                    </div>
                    <div className='accesories-div'>
                        <div className='speakers-div'>
                            <img src={speakers} alt='speakers' className='speakers-img'/>
                            <img src={speakersText} alt='text' className='speakers-text'/>
                        </div>
                        <div className='speakers-div'>
                            <img src={perfumes} alt='speakers' className='perfumes-img'/>
                            <img src={perfumeText} alt='text' className='perfumes-text'/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className='services-section'>
            <div className='service-div'>
                <img src={truck} alt='truck' />
                <div className='service-text-div'>
                    <p className='service-text'>FREE AND FAST DELIVERY</p>
                    <p className='service-des'>Free delivery for all orders over $140</p>
                </div>
            </div>
            <div className='service-div'>
                <img src={customer} alt='customer' />
                <div className='service-text-div'>
                    <p className='service-text'>24/7 CUSTOMER SERVICE</p>
                    <p className='service-des'>Friendly 24/7 customer support</p>
                </div>
            </div>
            <div className='service-div'>
                <img src={shield} alt='shield' />
                <div className='service-text-div'>
                    <p className='service-text'>MONEY BACK GUARANTEE</p>
                    <p className='service-des'>We reurn money within 30 days</p>
                </div>
            </div>
        </div>
        <div className='home-footer-div'>
            <Footer />
        </div>
    </>
  )
}

export default HomeSection