import { CartBox, CartImage, HeaderBottomLine, HeaderBottomLineBox, HeaderBox, HeaderIconSection, HeaderListItem, HeaderLogo, HeaderSearchBox, HeaderSearchItemBox, HeaderTextItemList, HeaderTextSection, IconList, SearchIcon, SearchIconImage, SearchText, Wishlist, WishlistImage } from "./Header.Styles"
import logo from '../../assets/logo.svg'
import searchicon from '../../assets/searchicon.svg'
import wishlist from '../../assets/wishlist.svg'
import cart from '../../assets/cart.svg'

const Header = () => {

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
            <CartBox>
              <CartImage src={cart} alt='cart' />
            </CartBox>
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