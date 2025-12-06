import React, { useState, useEffect } from 'react';

const Example = () => {
  const [count, setCount] = useState(0);

  // useEffect runs after the component renders
  useEffect(() => {
    console.log('Component rendered or count changed');
  }, [count]); // runs every time 'count' changes

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
};

export default Example;
