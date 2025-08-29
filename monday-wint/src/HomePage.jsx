import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import "./HomePage.css"
function HomePage() {
  const floors = Array.from({ length: 34 - 18 + 1 }, (_, i) => i + 18);




  return (
          <>
          <div className='hi'>
        <img src='wint-pixelart.png' width={150} height={150} />
        <h1>Wint
          <h1>Monday</h1> 
           </h1>
        
        <img src='monday-pixel art.png' width={150} height={150} />
      </div>
    <div className='floors'>
      <h1>Please Pick A floor</h1>
      <ul>
        {floors.map(floor => (
          <li key={floor}>
            <Link to={`/floor/${floor}`}>floor {floor}</Link>
          </li>
        ))}
      </ul>
         <Link to="/reports">All Reports</Link>
    </div>
    </>
  );
}

export default HomePage;