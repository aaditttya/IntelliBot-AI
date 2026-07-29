function DashboardHeader() {
  return (
    <header className="dashboard-header">
      <div>
        <p>IntelliBot workspace</p>
        <h1>AI Assistant</h1>
      </div>

      <div className="dashboard-online-status">
        <span />
        Online
      </div>
    </header>
  );
}

export default DashboardHeader;