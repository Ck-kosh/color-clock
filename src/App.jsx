import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import './App.css';

function App() {
  const [currenTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="Clock-container">
      <h1 className="title">Color Clock</h1>

      <p className="time">
        {format(currenTime, "EEEE, MMMM do yyyy, h:mm:ss a")}
      </p>
    </div>
  );
}
export default App