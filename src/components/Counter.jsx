import { useReducer } from "react";

function reducer(state, action){
    switch (action.type) {
      case "INCREMENT":
        return state + 1;
      case "INCREMENT_BY":
        return state + action.payload;
      case "DECREMENT":
        return state - 1;
      case "DECREMENT_BY":
        return state - action.payload;
      case "RESET":
        return 0
      default:
        return state
    }
  };

  export default function Counter(){
    const [count, dispatch] = useReducer(reducer, 0);

    return (
      <div>
        <p>Compteur : {count}</p>
        <button onClick={() => dispatch({ type: "INCREMENT" })}>
          Incrementer [++]
        </button>
        <button onClick={() => dispatch({ type: "INCREMENT_BY", payload: 5 })}>
          Incrementer de 5 [+= 5]
        </button>
        <button onClick={() => dispatch({ type: "DECREMENT"})}>
          Decrementer [--]
        </button>
        <button onClick={() => dispatch({ type: "RESET" })}>Reset [=0]</button>
      </div>
    );
  }