import {
  HeaderContainer,
  Title,
  ThemeButton
} from "../styles/components/Header.styles";

function Header({ alternarTema }) {
  return (
    <HeaderContainer>
      <Title>Lista de Tarefas</Title>

      <ThemeButton onClick={alternarTema}>
        Trocar Tema
      </ThemeButton>
    </HeaderContainer>
  );
}

export default Header;