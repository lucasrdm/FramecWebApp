import React from 'react';
import Dashboard from './components/Dashboard';
import EditableVehicles from './components/EditableVehicles';
import VehicleHistory from './components/VehicleHistory';

function App() {
    return (
        <div>
            <h1>Mechanic Shop Management</h1>
            <Dashboard />
            <EditableVehicles />
            <VehicleHistory />
        </div>
    );
}

export default App;