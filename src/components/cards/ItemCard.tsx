import { Product } from '../../data';
import './ItemCard.css'
import like from '../../assets/wishlist.svg'
import eye from '../../assets/eye.svg'
import StarRatings from 'react-star-ratings';
import { useNavigate } from 'react-router-dom';

const ItemCard = ({card}: {card:Product}) => {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate('/product')
    }
  return (
    <div className='item-card-div'>
        <div className='item-card-img-div'>
            <div className='item-card-img' onClick={handleClick}>
                <img src={card.image} className='item-img' alt='img-item' />
            </div>
            {
                card.discount && 
                <div className='discount-div'>
                    <p className='discount-text-1'>-{card.discount}%</p>
                </div>
            }
            {
                card.isNew && 
                <div className='discount-div new-tag-div'>
                    <p className='discount-text-1'>New</p>
                </div>
            }
            <div className='favourite-div'>
                <div className='image-favourite-div'>
                    <img src={like} alt='like' className='like-image'/>
                </div>
                <div className='image-favourite-div'>
                    <img src={eye} alt='eye' className='like-image'/>
                </div>
            </div>
        </div>
        <div className='item-card-details'>
            <p className='item-name-text'>{card.name}</p>
            <div className='item-price-section-div'>
                <p className='item-name-text'>${card.offerPrice}</p>
                <p className='original-price-text'>${card.price}</p>
            </div>
            <div className='item-ratings-div'>
                <div className='stars-div'>
                    <StarRatings
                        rating={card.ratings}
                        starDimension='16px'
                        starSpacing='1px'
                        starRatedColor='orange'
                        starEmptyColor='grey'
                    />
                </div>
                <p className='original-price-text item-review'>{`(${card.reviews})`}</p>
            </div>
        </div>
    </div>
  )
}

export default ItemCard;