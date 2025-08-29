import { useParams } from 'react-router-dom';
import FloorSection from './FloorSection';
import "./FloorPage.css";

function FloorPage() {
  const { floorNumber } = useParams();

  return (
    <div className='floor'>
      <FloorSection floorNumber={floorNumber} />
    </div>
  );
}

export default FloorPage;