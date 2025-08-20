import React, { useState } from 'react';
import Children_Comp from './Children_Comp';

const Parent_Comp: React.FC = () => {
  const [fullName] = useState('Quàng Duy Mạnh');

  return (
    <div>
      <h2>Họ và tên bên component cha: {fullName}</h2>
      <Children_Comp fullName={fullName} />
    </div>
  );
};

export default Parent_Comp;
