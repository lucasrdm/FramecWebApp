import axios from 'axios';

const API_URL = 'http://localhost:5000/api/vehicles';

export const fetchVehicles = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching vehicles:', error);
        throw error;
    }
};

export const updateVehicle = async (vehicleId, vehicleData) => {
    try {
        const response = await axios.put(`${API_URL}/${vehicleId}`, vehicleData);
        return response.data;
    } catch (error) {
        console.error('Error updating vehicle:', error);
        throw error;
    }
};

export const deleteVehicle = async (vehicleId) => {
    try {
        await axios.delete(`${API_URL}/${vehicleId}`);
    } catch (error) {
        console.error('Error deleting vehicle:', error);
        throw error;
    }
};