import Header from "./components/Header.jsx";
import './App.css'
import dogImage from './assets/husky.jpg'

function App() {

  const yourName = "Bin";

  const currentYear = 2026;

  const favoriteColor = "blue";


  return (

    <div>
      <Header />
      
      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>This is my first React component!</p>

      <p>My favorite color is {favoriteColor}.</p>

      <h2>Three things I’m excited to build with React</h2>

       <img src={dogImage} alt="Cute husky dog" width="180" className='object-center' />
      <ul>
        <li>Interactive websites</li>
        <li>Reusable UI components</li>
        <li>Creative portfolio projects</li>
      </ul>

     

    </div>

  );

}


export default App;
