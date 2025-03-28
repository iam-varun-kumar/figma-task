import styled from "styled-components";

export const HeaderBox = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 0px;
    gap: 148px;
    position: absolute;
    width: 1170px;
    height: 38px;
    left: 135px;
    top: 88px;
`

export const HeaderTextSection = styled.div`
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    padding: 0px;
    gap: 190px;
    width: 675px;
    height: 24px;
    flex: none;
    order: 0;
    flex-grow: 0;
`

export const HeaderIconSection = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 0px;
    gap: 10px;
    width: 347px;
    height: 38px;
    flex: none;
    order: 1;
    flex-grow: 0;
`
export const HeaderLogo = styled.img`
    width: 118px;
    height: 24px;
    flex: none;
    order: 0;
    flex-grow: 0;
`

export const HeaderTextItemList = styled.div`
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    padding: 0px;
    gap: 48px;
    width: 367px;
    height: 24px;
    flex: none;
    order: 1;
    flex-grow: 0;
`

export const HeaderListItem = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0px;
    width: 48px;
    height: 24px;
    flex: none;
    order: 0;
    flex-grow: 0;
`

export const HeaderSearchBox = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 7px 12px 7px 20px;
    gap: 10px;
    width: 240px;
    height: 38px;
    background: #F5F5F5;
    border-radius: 4px;
    flex: none;
    order: 0;
    flex-grow: 0;
`

export const HeaderSearchItemBox = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 0px;
    gap: 34px;
    width: 211px;
    height: 24px;
    flex: none;
    order: 0;
    flex-grow: 0;
`
export const SearchText = styled.p`
    width: 153px;
    height: 18px;
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 400;
    font-size: 12px;
    line-height: 18px;
    color: #000000;
    opacity: 0.5;
    flex: none;
    order: 0;
    flex-grow: 0;
`
export const SearchIcon = styled.div`
    width: 24px;
    height: 24px;
    flex: none;
    order: 1;
    flex-grow: 0;
`

export const SearchIconImage = styled.img`
    left: 16.67%;
    right: 16.67%;
    top: 16.67%;
    bottom: 16.67%;
`

export const IconList = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 0px;
    gap: 16px;
    width: 80px;
    height: 32px;
    flex: none;
    order: 1;
    flex-grow: 0;
    margin-left:15px
`

export const Wishlist = styled.div`
    width: 32px;
    height: 32px;
    display:flex;
    justify-content: center;
    align-items: center;
    order: 0;
    flex-grow: 0;
`

export const CartBox = styled.div`
    width: 32px;
    height: 32px;
    flex: none;
    order: 1;
    flex-grow: 0;
`
export const WishlistImage = styled.img`
    left: 0%;
    right: 0%;
    top: 0%;
    bottom: 0%;
    width: 28px;
    height: 28px;
`

export const CartImage = styled.img`
    left: 0%;
    right: 0%;
    top: 0%;
    bottom: 0%;
    width: 32px;
    height: 32px;
`

export const UserIcon = styled.img`
    width: 32px;
    height: 32px;
    flex: none;
    order: 2;
    flex-grow: 0;
`

export const HeaderBottomLineBox = styled.div`
    position: absolute;
    width: 1440px;
    height: 0px;
    left: 0px;
    top: 142px;
`

export const HeaderBottomLine = styled.div`
    left: 100%;
    right: -100%;
    top: 0%;
    bottom: 100%;
    opacity: 0.3;
    border: 0.5px solid #000000;
    transform: rotate(180deg);
`