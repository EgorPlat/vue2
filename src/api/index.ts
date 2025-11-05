import axios from 'axios';

const api = axios.create({
    baseURL: 'https://dummyjson.com/',//'https://jsonplaceholder.typicode.com',
    timeout: 10000,
});

export default api;