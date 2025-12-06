import React, { useEffect} from 'react'
function Welcomes() {
  
  useEffect(() => {
    alert(" Welcome to my React app!");
  }, []);

  return (
    <div>
      <h1> Welcome to my React app!</h1>
    </div>
  );
}


export default Welcomes
