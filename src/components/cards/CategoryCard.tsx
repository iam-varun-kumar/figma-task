import './CategoryCard.css'
import { Category } from '../../data';

const CategoryCard = ({category}: {category: Category}) => {
  return (
    <div className={category.name === 'Camera' ? `category-card-div highlight-div` : `category-card-div`}>
        <img src={category.image} alt='mobile' className='category-img'/>
        <p className={category.name === 'Camera' ? `category-text highlight-div-text` : `category-text`}>{category.name}</p>
    </div>
  )
}

export default CategoryCard;