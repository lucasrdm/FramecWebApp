import React from 'react';

const Dashboard = () => {
    return (
        <div className="dashboard">
            <h1>Mechanic Shop Dashboard</h1>
            <div className="metrics">
                <div className="metric">
                    <h2>Total Vehicles</h2>
                    <p>50</p>
                </div>
                <div className="metric">
                    <h2>Vehicles in Service</h2>
                    <p>10</p>
                </div>
                <div className="metric">
                    <h2>Completed Services</h2>
                    <p>200</p>
                </div>
            </div>
            <div className="navigation">
                <h2>Navigation</h2>
                <ul>
                    <li><a href="/editable-vehicles">Edit Vehicles</a></li>
                    <li><a href="/vehicle-history">View Vehicle History</a></li>
                </ul>
            </div>
        </div>
    );
};

export default Dashboard;