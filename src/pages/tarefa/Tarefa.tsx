import { useEffect, useState } from "react"

function Tarefa() {
  // Área de Lógica de Programação do Componente

  // Área de variável de Estado
  const [tarefa, setTarefa] = useState("");
  const [completado, setCompletado] = useState(false);


  //  Utilizar o hook useEffect
  useEffect(() => {

    if (completado) {
      setTarefa("Tarefa finalizada com sucesso")
    }

  }, [completado]);

  return (
    <div>
      <h2>Componente Tarefa</h2>
      <h3>{tarefa}</h3>
      <p>Conclua a tarefa</p>
      <button onClick={() => setCompletado(true)}>Concluir Tarefa</button>
    </div>
  )
}

export default Tarefa