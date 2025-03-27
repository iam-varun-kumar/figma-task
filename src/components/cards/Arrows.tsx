import './Arrows.css'
import leftArrow from '../../assets/left-arrow.svg';
import rightArrow from '../../assets/right-arrow.svg';

const Arrows = () => {
  return (
    <div className='arrows-div'>
        <img src={leftArrow} alt='left' className='arrow-img'/>
        <img src={rightArrow} alt='right' className='arrow-img'/>
    </div>
  )
}

export default Arrows