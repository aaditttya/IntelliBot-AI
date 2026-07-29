import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import ChatInput from "../../components/ChatInput/ChatInput";

import ChatArea from "./components/ChatArea";
import DashboardHeader from "./components/DashboardHeader";
import DashboardSidebar from "./components/DashboardSidebar";
import WelcomeScreen from "./components/WelcomeScreen";

import useConversation from "./hooks/useConversation";

import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const {
    messages,
    isSending,
    startNewConversation,
    sendMessage,
  } = useConversation();

  const handleLogout = () => {
    localStorage.removeItem(
      "intellibot_access_token",
    );

    toast.success("Signed out successfully.");

    navigate("/login", {
      replace: true,
    });
  };

  const handleNewConversation = () => {
    startNewConversation();
    toast.success("New conversation started.");
  };

  const focusChatInput = () => {
    document
      .querySelector(".chat-input")
      ?.focus();
  };

  const hasMessages = messages.length > 0;

  return (
    <main className="dashboard-page">
      <DashboardSidebar
        onNewConversation={handleNewConversation}
        onLogout={handleLogout}
      />

      <section className="dashboard-workspace">
        <DashboardHeader />

        {!hasMessages ? (
          <WelcomeScreen
            onStartConversation={focusChatInput}
          />
        ) : (
          <ChatArea
            messages={messages}
            isSending={isSending}
          />
        )}

        <div className="dashboard-chat-input-area">
          <ChatInput
            onSend={sendMessage}
            disabled={isSending}
          />
        </div>
      </section>
    </main>
  );
}

export default Dashboard;