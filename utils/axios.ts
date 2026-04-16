import axios from 'axios';
 
const axiosInstance = axios.create({
  baseURL: 'https://69da3f7026585bd92dd3b7e6.mockapi.io/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});
 
export default axiosInstance;
