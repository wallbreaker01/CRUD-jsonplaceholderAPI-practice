import axios from "axios";

const API = 'https://api.aidfastbd.com/api/GeneralInformation/GetAllGenericServiceList?serviceType=7&pageNumber=1&lat=23.8103&lon=90.4125';

export const getDoctors = async () => {
    try {
        const response = await axios.get(API);
        return response.data;
    } catch (error) {
        console.error('Error fetching doctor list:', error);
        throw error;
    }
};