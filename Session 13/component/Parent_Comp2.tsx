import React, { useState } from 'react';
import Children_Comp2 from './Children_Comp2';

const Parent_Comp: React.FC = () => {
  const [product] = useState({
    id: 1,
    name: 'Bưởi ba roi',
    price: '12.000 đ',
    quantity: 6
  });

  return (
    <div>
      <Children_Comp2 product={product} />
    </div>
  );
};

export default Parent_Comp;
