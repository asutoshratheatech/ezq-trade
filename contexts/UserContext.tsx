import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { getUsers } from '../data/mockData';

interface UserContextType {
  users: User[];
  currentUser: User | null;
  switchUser: (userId: number) => void;
}

export const UserContext = createContext<UserContextType>({
  users: [],
  currentUser: null,
  switchUser: () => {},
});

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const loadedUsers = getUsers();
    setUsers(loadedUsers);
    if (loadedUsers.length > 0) {
      const lastUserId = localStorage.getItem('lastUserId');
      const userToSelect = lastUserId 
        ? loadedUsers.find(u => u.id === parseInt(lastUserId, 10)) 
        : loadedUsers[0];
      setCurrentUser(userToSelect || loadedUsers[0]);
    }
  }, []);

  const switchUser = (userId: number) => {
    const newUser = users.find(u => u.id === userId);
    if (newUser) {
      setCurrentUser(newUser);
      localStorage.setItem('lastUserId', String(userId));
    }
  };

  return (
    <UserContext.Provider value={{ users, currentUser, switchUser }}>
      {children}
    </UserContext.Provider>
  );
};
