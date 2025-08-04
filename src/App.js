import { useState } from 'react';
import './App.css';

function App() {
  const [color, setColor] = useState('white');
  const colors = ['red', 'green', 'blue', 'yellow', 'pink', 'purple', 'orange', 'cyan', 'magenta', 'brown', 'gray', 'black', 'white', 'lightblue', 'lightgreen', 'lightcoral', 'lightgoldenrodyellow', 'lightsalmon', 'lightseagreen', 'lightsteelblue', 'lightyellow', 'lightpink', 'lavender', 'peachpuff', 'plum', 'thistle', 'turquoise', 'violet', 'wheat', 'gold', 'silver', 'indigo', 'maroon', 'navy', 'olive', 'teal', 'coral', 'crimson', 'darkblue', 'darkgreen', 'darkred', 'darkorange', 'darkviolet', 'darkcyan', 'darkmagenta', 'darkgray', 'lightgray', 'darkslategray', 'lightslategray', 'slateblue', 'slategray', 'sandybrown', 'seagreen', 'skyblue', 'springgreen', 'steelblue', 'tan', 'tomato', 'turquoise', 'violetred', 'yellowgreen'];

  const randomColor = () => {
    for (let i = 0; i < colors.length; i++) {
      setTimeout(() => {
        setColor(colors[i]);
      }, i * 2000);
      if (i === colors.length - 1) {
        i = -1; // Reset i to loop through colors again
        setTimeout(() => {
          randomColor(); // Call the function again to continue the loop
        }, colors.length * 2000); // Wait for the last color to finish before restarting
        return; // Exit the function to prevent further execution
      }
    }
  };

  // Dynamically compute text color for better contrast
  const textColor = (color === 'yellow' || color === 'white') ? 'black' : 'white';

  return (
    <div
      className=" w-full h-screen duration-200 flex "
      style={{ backgroundColor: color }}
    >
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-2 shadow-lg bg-white px-3 py-2 rounded-3xl'>
          <button
            onClick={() => setColor('red')}
            className="m-2 bg-red-500 p-3 rounded-3xl"
            style={{ color: textColor }}
          >
            Red
          </button>
          <button
            onClick={() => setColor('green')}
            className="m-2 bg-green-500 p-3 rounded-3xl"
            style={{ color: textColor }}
          >
            Green
          </button>
          <button
            onClick={() => setColor('blue')}
            className="m-2 bg-blue-500 p-3 rounded-3xl"
            style={{ color: textColor }}
          >
            Blue
          </button>
          <button
            onClick={() => setColor('yellow')}
            className="m-2 bg-yellow-500 p-3 rounded-3xl"
            style={{ color: textColor }}
          >
            Yellow
          </button>
          <button
            onClick={randomColor}
            className="m-2 bg-gray-500 p-3 rounded-3xl"
            style={{ color: textColor }}
          >
            Random
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
