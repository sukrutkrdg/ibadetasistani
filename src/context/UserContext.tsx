// src/context/UserContext.tsx
import React, { createContext, useState, useContext } from 'react';

interface UserContextProps {
  isPremium: boolean;
  upgradeToPremium: () => void;
}

const UserContext = createContext<UserContextProps>({
  isPremium: false,
  upgradeToPremium: () => {},
});

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPremium, setIsPremium] = useState(false);

  const upgradeToPremium = () => {
    setIsPremium(true);
  };

  return (
    <UserContext.Provider value={{ isPremium, upgradeToPremium }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
