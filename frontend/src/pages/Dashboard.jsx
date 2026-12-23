import "./App.css";
function Dashboard() {
  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h2>سامانه مدیریت تیکت</h2>
        <div>مدیر سیستم</div>
      </header>
      <main className="dashboard-content">
        <h1>داشبورد</h1>
        <p>به سامانه مدیریت تیکت خوش آمدید</p>

        <div className="dashboard-card">
          <h3>تیکت های جدید</h3>
          <strong>0</strong>
        </div>
        <div className="dashboard-card">
          <h3>در انتظار پاسخ</h3>
          <strong>0</strong>
        </div>
      </main>
    </div>
  );
}
export default Dashboard;
