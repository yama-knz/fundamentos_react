import { useState } from "react";

function Contador() {
  // Área de lógica de uma função
  // Hook useState => manipula o Estado do Componente
  const [valor, setValor] = useState(0);  // Define uma variável de Estado

  function handleClick() {
    setValor(valor + 1);
  }

  return (  // PARTE DO HTML/CSS

    <div>
      <h1>Componente Contador</h1>
      <p>O valor atual é: {valor}</p>
      <button onClick={handleClick}>Adicionar +1</button>
    </div>

  )
}

export default Contador