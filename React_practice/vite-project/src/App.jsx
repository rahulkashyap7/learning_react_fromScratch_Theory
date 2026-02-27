import { useState } from "react"

const App = () => {
  const [num, setnum] = useState(0);

  function increaseNum() {
    setnum(num + 1)
  }
  function decreaseNum() {
    setnum(num - 1)
  }

  return (
    <div className="bg-gray-900 h-screen flex flex-col items-center justify-center">
      <h1 className="bg-red-950 text-white text-2xl w-50 text-center rounded-lg">{num}</h1>

      <button className="px-4px bg-blue-200 text-black rounded text-2xl w-50 mt-2" onClick={increaseNum}>Increase</button>
      <button className="px-4px bg-blue-200 text-black rounded text-2xl w-50 mt-2" onClick={decreaseNum}>Decrease</button>
    </div>
  );
}

export default App