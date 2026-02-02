"use client"; // This is the key!

import { useUser } from "@/context/UserContext";
import { SocketProvider } from "@/context/SocketContext";

export default function SocketWrapper({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUser();

  // Show a loading state while we fetch the user profile
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Loading Profile...</p>
      </div>
    );
  }

  return (
    <SocketProvider userId={user?.userId?.toString()}>
      {children}
    </SocketProvider>
  );
}