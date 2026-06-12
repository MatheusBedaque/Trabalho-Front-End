import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`

*{
  margin:0;
  padding:0;
  box-sizing:border-box;
}

body{
  background:${({theme}) => theme.body};
  color:${({theme}) => theme.text};
  font-family:Arial, sans-serif;
  transition:0.3s;
}

button{
  cursor:pointer;
}

`;

export default GlobalStyle;