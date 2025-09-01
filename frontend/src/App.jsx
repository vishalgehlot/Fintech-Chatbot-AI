import React from "react";
import TopBar from "./components/TopBar";
import ChatPage from "./components/ChatPage";

export default function App(){
  return (
    <div className="app">
      <TopBar />
      <ChatPage />
    </div>
  );
}
