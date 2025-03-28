import { CartBox, CartImage, HeaderBottomLine, HeaderBottomLineBox, HeaderBox, HeaderIconSection, HeaderListItem, HeaderLogo, HeaderSearchBox, HeaderSearchItemBox, HeaderTextItemList, HeaderTextSection, IconList, SearchIcon, SearchIconImage, SearchText, UserIcon, Wishlist, WishlistImage } from "./Header.Styles"
import logo from '../../assets/logo.svg'
import searchicon from '../../assets/searchicon.svg'
import wishlist from '../../assets/wishlist.svg'
import cart from '../../assets/cart.svg'
import user from '../../assets/user.svg'
import { useLocation, useNavigate } from "react-router-dom"

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const handleclick = () => {
      navigate('/cart');
  }
  const showProfileIcon = location.pathname === '/cart' || location.pathname === '/checkout'
  const headerListItems = ["Home", "Contact", "About", "Signup"]

  return (
    <>
      <HeaderBox>
        <HeaderTextSection>
          <HeaderLogo src={logo} alt="Exlusive"/>
          <HeaderTextItemList>
            {
              headerListItems.map((element) => 
                <HeaderListItem>{element}</HeaderListItem>
              )
            }
          </HeaderTextItemList>
        </HeaderTextSection>
        <HeaderIconSection>
          <HeaderSearchBox>
            <HeaderSearchItemBox>
              <SearchText>What are you looking for?</SearchText>
              <SearchIcon>
                <SearchIconImage src={searchicon} alt='search' />
              </SearchIcon>
            </HeaderSearchItemBox>
          </HeaderSearchBox>
          <IconList>
            <Wishlist>
              <WishlistImage src={wishlist} alt="wishlist"/>
            </Wishlist>
            <CartBox onClick={handleclick}>
              <CartImage src={cart} alt='cart' />
            </CartBox>
            {showProfileIcon && <UserIcon src={user} alt='user' />}
          </IconList>
        </HeaderIconSection>
      </HeaderBox>
      <HeaderBottomLineBox>
        <HeaderBottomLine />
      </HeaderBottomLineBox>
    </>

  )
}

export default Header;