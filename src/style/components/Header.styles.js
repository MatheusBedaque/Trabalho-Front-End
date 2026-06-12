import styled from "styled-components";

export const HeaderContainer = styled.header`
  display:flex;
  justify-content:space-between;
  align-items:center;

  padding:20px;
  margin-bottom:20px;
`;

export const Title = styled.h1`
  font-size:2rem;
`;

export const ThemeButton = styled.button`
  padding:10px;
  border:none;
  border-radius:8px;

  background:${({theme}) => theme.primary};
  color:white;
`;