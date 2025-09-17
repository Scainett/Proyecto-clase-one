import { useState } from 'react';

function Counter() {
  const [contador, setCounter] = useState(0);
  const [mensaje, setMensaje] = useState('');

  const incrementar = () => {
    setCounter(prev => prev + 1);
    setMensaje(`Has clickeado ${Counter + 1} veces`);
  };

  return (
    <div className="counter-app">
      <h2>Contador Interactivo</h2>
      <p className="numero">{counter}</p>
      <button 
        onClick={incrementar}
        className="btn-primary"
      >
        Incrementar
      </button>
      {mensaje && <p className="mensaje">{mensaje}</p>}
    </div>  
  );
}