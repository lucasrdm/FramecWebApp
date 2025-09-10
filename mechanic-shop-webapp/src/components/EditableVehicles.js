import React, { useState, useEffect } from 'react';

const EditableVehicles = () => {
    const [vehicles, setVehicles] = useState([]);
    const [editingVehicle, setEditingVehicle] = useState(null);
    const [formData, setFormData] = useState({ make: '', model: '', year: '' });

    useEffect(() => {
        // Fetch vehicles from API (placeholder function)
        const fetchVehicles = async () => {
            // Replace with actual API call
            const response = await fetch('/api/vehicles');
            const data = await response.json();
            setVehicles(data);
        };
        fetchVehicles();
    }, []);

    const handleEditClick = (vehicle) => {
        setEditingVehicle(vehicle.id);
        setFormData({ make: vehicle.make, model: vehicle.model, year: vehicle.year });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSave = async () => {
        // Replace with actual API call to update vehicle
        await fetch(`/api/vehicles/${editingVehicle}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });
        setVehicles(vehicles.map(vehicle => (vehicle.id === editingVehicle ? { ...vehicle, ...formData } : vehicle)));
        setEditingVehicle(null);
        setFormData({ make: '', model: '', year: '' });
    };

    return (
        <div>
            <h2>Editable Vehicles</h2>
            <ul>
                {vehicles.map(vehicle => (
                    <li key={vehicle.id}>
                        {editingVehicle === vehicle.id ? (
                            <div>
                                <input
                                    type="text"
                                    name="make"
                                    value={formData.make}
                                    onChange={handleInputChange}
                                />
                                <input
                                    type="text"
                                    name="model"
                                    value={formData.model}
                                    onChange={handleInputChange}
                                />
                                <input
                                    type="text"
                                    name="year"
                                    value={formData.year}
                                    onChange={handleInputChange}
                                />
                                <button onClick={handleSave}>Save</button>
                            </div>
                        ) : (
                            <div>
                                {vehicle.make} {vehicle.model} ({vehicle.year})
                                <button onClick={() => handleEditClick(vehicle)}>Edit</button>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default EditableVehicles;