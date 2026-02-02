"use client";
import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

interface SocketContextType {
  stompClient: Client | null;
  isConnected: boolean;
}

const SocketContext = createContext<SocketContextType | null>(null);

export const SocketProvider = ({ children, userId }: { children: React.ReactNode; userId: string | undefined }) => {
  const [isConnected, setIsConnected] = useState(false);
  const clientRef = useRef<Client | null>(null);

  useEffect(() => {
    if (!userId) return;

    const socket = new SockJS("http://localhost:8080/game/ws");
    const client = new Client({
      webSocketFactory: () => socket,
      connectHeaders: { "X-User-Id": userId },
      reconnectDelay: 5000,
      onConnect: () => {
        console.log("Global WS Connected");
        setIsConnected(true);
      },
      onDisconnect: () => setIsConnected(false),
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
    };
  }, [userId]);

  return (
    <SocketContext.Provider value={{ stompClient: clientRef.current, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) throw new Error("useSocket must be used within a SocketProvider");
  return context;
};