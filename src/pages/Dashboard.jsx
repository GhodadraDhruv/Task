import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [loading, setLoading] = useState(true);

  // READ: Fetch data
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/todos?_limit=6')
      .then(res => {
        setItems(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // CREATE
  const addItem = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    const data = { title: newItem, id: Date.now(), completed: false };
    setItems([data, ...items]);
    setNewItem("");
  };

  // DELETE
  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1 style={{color:"white"}}>Project Dashboard</h1>
          <p>Welcome back! Here is what's happening today.</p>
        </div>
        <button className="btn-primary" onClick={() => window.print()}>Export Report</button>
      </header>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Tasks</span>
          <span className="stat-value">{items.length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Active Projects</span>
          <span className="stat-value">12</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Efficiency</span>
          <span className="stat-value text-blue">94%</span>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Input Section */}
        <div className="action-bar">
          <h3>Task Manager</h3>
          <form className="input-group" onSubmit={addItem}>
            <input 
              value={newItem} 
              onChange={(e) => setNewItem(e.target.value)}
              placeholder="Add a new project task..."
            />
            <button type="submit">Create Task</button>
          </form>
        </div>

        {/* List Section */}
        <div className="table-wrapper">
          {loading ? (
            <div className="loader">Loading tasks...</div>
          ) : (
            <table className="task-table">
              <thead>
                <tr>
                  <th>Task Name</th>
                  <th>Status</th>
                  <th>ID</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="table-row">
                    <td className="task-title">{item.title}</td>
                    <td>
                      <span className={`status-pill ${item.completed ? 'done' : 'pending'}`}>
                        {item.completed ? 'Completed' : 'Active'}
                      </span>
                    </td>
                    <td className="text-muted">#{item.id.toString().slice(-4)}</td>
                    <td className="text-right">
                      <button className="delete-btn" onClick={() => deleteItem(item.id)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;