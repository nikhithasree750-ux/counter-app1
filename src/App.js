import React, {useState} from 'react';
function App(){
  const [count, setCount] = useState(0);
  return (
    <div style={{padding:20}}>
      <h1>Counter: {count}</h1>
      <button onClick={()=>setCount(c=>c+1)}>Increase</button>
      <button onClick={()=>setCount(c=>c-1)}>Decrease</button>
      <button onClick={()=>setCount(0)}>Reset</button>
    </div>
  );
}
export default App;
