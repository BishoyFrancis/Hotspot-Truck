import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';

const UsersList = () => {
  const user = useSelector((state) => state.auth.user); // Get logged-in user from Redux store

  useEffect(() => {
    console.log('UsersList component mounted');
    console.log('Logged-in user:', user); // Log user details in the console
  }, [user]);
  return (
    <div>
      <h2>Logged-In User</h2>
      {user ? (
        <div>
          <p>Username: {user.username}</p>
          <p>Name: {user.name}</p>
          <p>Phone Number: {user.phoneNumber}</p>
        </div>
      ) : (
        <p>No user logged in.</p>
      )}
    </div>
  );
};

export default UsersList;

