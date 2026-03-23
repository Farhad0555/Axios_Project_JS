import React, { use } from 'react';

const User = ({ dataPromise }) => {
  const dataRes = use(dataPromise);
  const users = dataRes.data; 

  return (
    <div>
      {users.map((p) => (
        <p key={p.id}>Name: {p.name}</p> 
      ))}
    </div>
  );
};

export default User;