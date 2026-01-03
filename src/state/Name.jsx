import React, { useState } from 'react';

const Name = () => {

  const [name, setName] = useState("")
  const onChangeName = (e) => {setName(e.target.value)}

  return (
    <div>
      {name}
      <input type="text" onChange={onChangeName} />
    </div>
  );
};

export default Name;