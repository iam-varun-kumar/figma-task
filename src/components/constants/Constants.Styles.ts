import styled from "styled-components";

export const OutlineButton = styled.button`
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 16px 48px;
    gap: 10px;
    width: 218px;
    height: 56px;
    border: 1px solid rgba(0, 0, 0, 0.5);
    border-radius: 4px;
    background: white;
    cursor: pointer;
`

export const PrimaryButton = styled.button`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 16px 48px;
    gap: 10px;
    width: 260px;
    height: 56px;
    background: #000000;
    border-radius: 4px;
    cursor: pointer;
    &:hover {
        background:rgb(239, 68, 68);
        border: none
    }
`

export const OutlineButtonText = styled.p`
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 500;
    font-size: 16px;
    line-height: 24px;
    color: #000000;
`

export const PrimaryButtonText = styled.p`
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    color: #FAFAFA;
`

export const InputBox = styled.input`
    box-sizing: border-box;
    width: 300px;
    height: 56px;
    border: 1px solid #000000;
    border-radius: 4px;
`