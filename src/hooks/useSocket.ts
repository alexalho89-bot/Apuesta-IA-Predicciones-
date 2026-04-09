import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { UserNotification, MatchEvent } from '../types';

export const useSocket = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [notifications, setNotifications] = useState<UserNotification[]>([]);
  const [lastMatchUpdate, setLastMatchUpdate] = useState<{ matchId: string, score: { home: number, away: number }, event: MatchEvent } | null>(null);

  useEffect(() => {
    const newSocket = io();
    setSocket(newSocket);

    newSocket.on('notification', (notification: UserNotification) => {
      setNotifications(prev => [notification, ...prev].slice(0, 50));
      
      // Browser notification if permitted
      if (Notification.permission === 'granted') {
        new Notification(notification.title, { body: notification.message });
      }
    });

    newSocket.on('match_update', (update) => {
      setLastMatchUpdate(update);
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return { socket, notifications, lastMatchUpdate, markAsRead };
};
