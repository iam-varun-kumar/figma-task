import { TopHeaderBox, TopHeaderDiv, TopHeaderDropdown, TopHeaderDropdownImg, TopHeaderLanguageSelect, TopHeaderLanguageText, TopHeaderShopNowText, TopHeaderText, TopHeaderTextBox } from "./TopHeader.Styles";
import dropdown from '../../assets/dropdown.svg'

const TopHeader = () => {
  return (
    <TopHeaderDiv>
      <TopHeaderBox>
        <TopHeaderTextBox>
          <TopHeaderText>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</TopHeaderText>
          <TopHeaderShopNowText>ShopNow</TopHeaderShopNowText>
        </TopHeaderTextBox>
        <TopHeaderLanguageSelect>
          <TopHeaderLanguageText>English</TopHeaderLanguageText>
          <TopHeaderDropdown>
            <TopHeaderDropdownImg src={dropdown} alt="dropdown"/>
          </TopHeaderDropdown>
        </TopHeaderLanguageSelect>
      </TopHeaderBox>
    </TopHeaderDiv>
  )
}

export default TopHeader;