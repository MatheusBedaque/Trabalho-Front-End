import styled from "styled-components";

export const TarefaCard = styled.div`
  background:${({theme}) => theme.card};

  padding:15px;
  margin-top:10px;

  border-radius:8px;

  display:flex;
  justify-content:space-between;
  align-items:center;
`;

export const Texto = styled.span`
  text-decoration:${props => props.concluida ? "line-through" : "none"};
`;

export const Acoes = styled.div`
  display:flex;
  gap:10px;
`;