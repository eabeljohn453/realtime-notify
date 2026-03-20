"use client";

import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

export default function NotificationUI() {
  const [notification, setNotification] = useState([]);
  const [connect, setConnect] = useState(false);
  const socketRef = useRef(null);
 
  useEffect(() => { 
   fetch("http://localhost:5000/notifications")
      .then(res => res.json())
      .then(data => {
        console.log("FETCHED:", data);
        setNotification([...data]);  
      })
      .catch(err => {
      console.error("FETCH ERROR:", err);
      setNotification([]);  
    });
  }, []);
 
  useEffect(() => {
    if (socketRef.current) return;

    const socket = io("http://localhost:5000")
    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("connected");
      setConnect(true);
    });

    socket.on("new_notification", (data) => {
      setNotification(prev => [data, ...prev]);
    });

    socket.on("disconnect", () => {
      console.log("socket disconnect");
      setConnect(false);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white px-5 py-10">
      
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">Realtime Notify</h1>
        <p className="text-slate-400 mt-2">
          Instant updates. Real-time experience.
        </p>
      </div>

      <div className="flex items-center gap-2 bg-white/5 border border-white/10 w-fit mx-auto px-4 py-2 rounded-lg mb-6">
        <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>
        <p className="text-sm">{connect ? "connected" : "disconnected"}</p>
      </div>

      <div className="max-w-lg mx-auto bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-lg">
        
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">🔔 Notifications</h2>
          <span className="bg-red-500 text-xs px-3 py-1 rounded-full font-semibold">
            {notification.length}
          </span>
        </div>

        <div className="space-y-3">
          {notification.map((item, index) => (
            <div
              key={index}
              className="flex gap-3 bg-white/10 p-3 rounded-lg hover:bg-white/20 transition cursor-pointer"
            >
              <div className="text-xl">{item.icon}</div>
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <span className="text-xs text-slate-400">{item.time}</span>
              </div>
            </div>
          ))}
        </div>

        {notification.length === 0 && (
          <p className="text-center text-slate-400 text-xs mt-4">
            No more notifications
          </p>
        )}
      </div>
    </div>
  );
}