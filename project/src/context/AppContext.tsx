import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Destination, Trip, User, ChatMessage } from '../types';
import { destinations } from '../data/destinations';

interface AppContextType {
  destinations: Destination[];
  selectedDestination: Destination | null;
  setSelectedDestination: (destination: Destination | null) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  trips: Trip[];
  setTrips: (trips: Trip[]) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  clearChatMessages: () => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const addChatMessage = (message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const newMessage: ChatMessage = {
      ...message,
      id: `msg-${Date.now()}`,
      timestamp: new Date(),
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  const clearChatMessages = () => {
    setChatMessages([]);
  };

  return (
    <AppContext.Provider
      value={{
        destinations,
        selectedDestination,
        setSelectedDestination,
        user,
        setUser,
        trips,
        setTrips,
        chatMessages,
        addChatMessage,
        clearChatMessages,
        loading,
        setLoading
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};