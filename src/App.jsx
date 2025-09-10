import './App.css'
import { useState } from 'react';
import ColorConverter from './components/ColorConverter';
import isValidHEX from './components/isValidHEX';
import convert from './components/convert';

function App() {
  const [color, setColor] = useState('#ffffff');
  const [output,  setOutput] = useState('');

  const converterStyle = {
    backgroundColor: color
  }

  function handleChange(e) {
    e.preventDefault()
    const value = e.target.value;

    if (isValidHEX(value)) {
      setColor(value);

      const rgb = convert(value);
      setOutput(rgb)

    } else if (!isValidHEX(value) && value.length === 7) {
      setOutput('Ошибка!')
    }
  }

  return (
    <div className="converter-wrapper" style={converterStyle}>
      <ColorConverter onChange={handleChange} output={output}/>
    </div>
  )
}

export default App;
