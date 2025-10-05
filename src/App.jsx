import './App.css';
import { useState, useCallback } from 'react';

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(true);
  const [password, setPassword] = useState("");

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*_+";

    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700'>
      <h1 className='text-white text-center'>Password generator</h1>

      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={password}
          className='outline-none w-full py-1 px-3'
          placeholder='password'
          readOnly
        />
      </div>

      <button
        className='bg-orange-500 text-white px-4 py-2 rounded mb-4'
        onClick={passwordGenerator}
      >
        Password Generator
      </button>

      <div className="flex text-sm gap-x-2">
        <div className='flex items-center gap-x-1'>
          <input 
            type="range" 
            min={6} 
            max={100} 
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className='cursor-pointer'
          />
          <span className='text-white'>{length}</span>
          
        </div>
      </div>
    </div>
  );
}

export default App;
