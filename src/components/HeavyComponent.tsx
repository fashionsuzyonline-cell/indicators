import React from 'react';

const HeavyComponent: React.FC = () => {
  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', marginTop: '20px' }}>
      <h2>Heavy Component (Lazily Loaded)</h2>
      <p>This component was loaded separately from the main bundle.</p>
    </div>
  );
};

export default HeavyComponent;
