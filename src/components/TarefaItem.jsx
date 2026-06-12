import {
  TarefaCard,
  Texto,
  Acoes
} from "../styles/components/Tarefa.styles";

function TarefaItem({
  tarefa,
  concluir,
  remover
}) {

  return (
    <TarefaCard>

      <Texto concluida={tarefa.concluida}>
        {tarefa.texto}
      </Texto>

      <Acoes>

        <button
          onClick={() => concluir(tarefa.id)}
        >
          ✓
        </button>

        <button
          onClick={() => remover(tarefa.id)}
        >
          X
        </button>

      </Acoes>

    </TarefaCard>
  );
}

export default TarefaItem;