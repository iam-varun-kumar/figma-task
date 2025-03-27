import './Sidebar.css'
import dropdown from '../../assets/blackdropdown.svg'

const SideBar = () => {
  return (
    <div className='sidebar-box'>
        <div className='category-section-1'>
            <p className="sidebar-text">Women's Fashion</p>
            <img src={dropdown} alt='dropdown-2' className="dropdown" />
        </div>
        <div className='category-section-2'>
            <p className="sidebar-text">Men's Fashion</p>
            <img src={dropdown} alt='dropdown-1' className="dropdown" />
        </div>
        <div className='text-section'>
            <p className="sidebar-text">Electronics</p>
            <p className="sidebar-text">Home & Lifestyle</p>
            <p className="sidebar-text">Medicine</p>
            <p className="sidebar-text">Sports & outdoor</p>
            <p className="sidebar-text">Baby's & Toy</p>
            <p className="sidebar-text">Groceries & Pets</p>
            <p className="sidebar-text">Health & Beauty</p>
        </div>
        <div className='side-line'></div>
    </div>
  )
}

export default SideBar;