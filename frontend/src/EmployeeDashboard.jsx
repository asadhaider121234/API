function EmployeeDashboard() {
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 40 }}>
      <h1>Employee Dashboard</h1>
      <p>Welcome. You have limited, self-service access here.</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default EmployeeDashboard;
