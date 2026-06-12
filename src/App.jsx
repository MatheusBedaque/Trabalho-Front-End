import { useState } from "react";

import { ThemeProvider } from "styled-components";

import Header from "./components/Header";
import FormularioTarefa from "./components/FormularioTarefa";
import TarefaItem from "./components/TarefaItem";
import Filtros from "./components/Filtros";

import GlobalStyle from "./styles/GlobalStyle";

import {
  lightTheme,
  darkTheme
} from "./styles/themes";

function App() {

  const [temaEscuro, setTemaEscuro] =
    useState(false);

  const [tarefas, setTarefas] =
    useState([]);

  const [filtro, setFiltro] =
    useState("todas");

  const adicionarTarefa = (texto) => {

    const nova = {
      id: Date.now(),
      texto,
      concluida: false
    };

    setTarefas([...tarefas, nova]);
  };

  const concluir = (id) => {

    setTarefas(
      tarefas.map(tarefa =>
        tarefa.id === id
          ? {
              ...tarefa,
              concluida: !tarefa.concluida
            }
          : tarefa
      )
    );
  };

  const remover = (id) => {

    setTarefas(
      tarefas.filter(
        tarefa => tarefa.id !== id
      )
    );
  };

  const tarefasFiltradas =
    tarefas.filter(tarefa => {

      if(filtro === "ativas")
        return !tarefa.concluida;

      if(filtro === "concluidas")
        return tarefa.concluida;

      return true;
    });

  return (
    <ThemeProvider
      theme={
        temaEscuro
          ? darkTheme
          : lightTheme
      }
    >

      <GlobalStyle />

      <div
        style={{
          maxWidth:"700px",
          margin:"30px auto"
        }}
      >

        <Header
          alternarTema={() =>
            setTemaEscuro(!temaEscuro)
          }
        />

        <FormularioTarefa
          adicionarTarefa={
            adicionarTarefa
          }
        />

        <Filtros
          filtro={filtro}
          setFiltro={setFiltro}
        />

        {tarefasFiltradas.map(
          tarefa => (
            <TarefaItem
              key={tarefa.id}
              tarefa={tarefa}
              concluir={concluir}
              remover={remover}
            />
          )
        )}

      </div>

    </ThemeProvider>
  );
}

export default App;