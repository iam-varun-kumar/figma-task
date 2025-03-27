import './CartItemCard.css'
import cancelIcon from '../../assets/icon-cancel.svg'
import { Typography } from '../Typography/Text.Styles';
import LCD from '../../assets/lcd-monitor.svg'

const CartItemCard = () => {
  return (
    <div className='card-container'>
        <div className='name-section'>
            <div className='image-container'>
                <img src={cancelIcon} alt='cancel' className='icon-cancel' />
                <img src={LCD} alt='image' className='product-image' />
            </div>
            <p className='product-name'>LCD Monitor</p>
        </div>
        <Typography>$650</Typography>
        <input type='number' value={1} className='quantity-box'/>
        <Typography>$650</Typography>
    </div>
  )
}

export default CartItemCard;