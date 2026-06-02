import Child from './Child.jsx'
import { useState } from 'react';


function App() {
  const [word, setWord ]=useState(' hello');

  return (
    <div className='parent'>
      <h1>{word}</h1>
      <Child 
      changeWord={word => setWord(word)}
      
      />
    
      
    </div>
  );

}
export default App;
