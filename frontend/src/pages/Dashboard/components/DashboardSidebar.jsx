import {
  FiDatabase,
  FiFileText,
  FiLogOut,
  FiMessageSquare,
  FiPlus,
  FiSettings,
  FiUser,
} from "react-icons/fi";

function DashboardSidebar({
  onNewConversation,
  onLogout,
}) {
  return (
    <aside className="dashboard-sidebar">
      <div>
        <div className="dashboard-logo">
          IntelliBot
          <span>AI</span>
        </div>

        <button
          type="button"
          className="dashboard-new-chat-button"
          onClick={onNewConversation}
        >
          <FiPlus />
          New conversation
        </button>

        <nav className="dashboard-navigation">
          <button
            type="button"
            className="dashboard-nav-item dashboard-nav-item-active"
          >
            <FiMessageSquare />
            AI Chat
          </button>

          <button
            type="button"
            className="dashboard-nav-item"
          >
            <FiFileText />
            Documents
          </button>

          <button
            type="button"
            className="dashboard-nav-item"
          >
            <FiDatabase />
            Knowledge base
          </button>

          <button
            type="button"
            className="dashboard-nav-item"
          >
            <FiSettings />
            Settings
          </button>
        </nav>
      </div>

      <div className="dashboard-sidebar-footer">
        <div className="dashboard-user">
          <div className="dashboard-user-avatar">
            <FiUser />
          </div>

          <div>
            <strong>IntelliBot User</strong>
            <span>Authenticated account</span>
          </div>
        </div>

        <button
          type="button"
          className="dashboard-logout-button"
          onClick={onLogout}
        >
          <FiLogOut />
          Sign out
        </button>
      </div>
    </aside>
  );
}

export default DashboardSidebar;