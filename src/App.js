import './App.css';
import { useSelector, useDispatch } from 'react-redux';
import { increament, decreament } from './redux/counterSlice';

function App() {

  const counter = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="App">
      <div class="counter">
        <button id="decrease"
        onClick={()=>dispatch(decreament())}
        >-</button>
        <div class="count">{counter}</div>
        <button id="increase"
        onClick={()=>dispatch(increament())}
        >+</button>

      </div>
    </div>
  );
}

export default App;
