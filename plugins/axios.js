// plugins/axios.js
import axios from 'axios';
import Cookies from 'js-cookie';

const createAxiosInstance = ({ $config, redirect }) => {
  const apiUrl = $config?.public?.apiUrl;
  const axiosInstance = axios.create({
    baseURL: apiUrl,
    withCredentials: true // Ensures cookies are sent with requests
  });

  // Request interceptor to add the access token to the headers
  axiosInstance.interceptors.request.use((config) => {
    const token = Cookies.get('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }, (error) => {
    return Promise.reject(error);
  });

  // Response interceptor to handle responses
  axiosInstance.interceptors.response.use((response) => {
    return response;
  }, (error) => {
    if (error.response.status === 401) {
      Cookies.remove('access_token');
      if (redirect) {
        redirect('/user-registration/login');
      }
    }
    return Promise.reject(error);
  });

  return axiosInstance;
};

// export default (context, inject) => {
//   const axiosInstance = createAxiosInstance(context);
//   inject('api', axiosInstance);
// };

// Export the function to create the axios instance
export default createAxiosInstance;
