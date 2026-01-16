import { useContext } from "react";
import { CounterContext } from "../Context/CounterContext";

function Counter(){
    const{state,dispatch}=useContext(CounterContext);
    return(
        <div>
            <h2>Count:{state.count}</h2>

            <button onClick={()=> dispatch({type:"INCREMENT"})}>
                INCREMENT
            </button>

            <button onClick={()=> dispatch({type:"DECREMENT"})}>
                DECREMENT
            </button>

        </div>
    );
}
export default Counter;