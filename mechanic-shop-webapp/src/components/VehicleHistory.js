import React, { useEffect, useState } from 'react';

const VehicleHistory = () => {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const fetchVehicleHistory = async () => {
            try {
                const response = await fetch('/api/vehicle-history'); // Adjust the API endpoint as needed
                const data = await response.json();
                setHistory(data);
            } catch (error) {
                console.error('Error fetching vehicle history:', error);
            }
        };

        fetchVehicleHistory();
    }, []);

    return (
        <div>
            <h2>Vehicle History</h2>
            <table>
                <thead>
                    <tr>
                        <th>Vehicle ID</th>
                        <th>Date</th>
                        <th>Service</th>
                        <th>Details</th>
                    </tr>
                </thead>
                <tbody>
                    {history.map((entry) => (
                        <tr key={entry.id}>
                            <td>{entry.vehicleId}</td>
                            <td>{new Date(entry.date).toLocaleDateString()}</td>
                            <td>{entry.service}</td>
                            <td>{entry.details}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default VehicleHistory;