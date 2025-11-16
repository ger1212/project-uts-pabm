import axios from "axios";

export const API_BASE_URL = "https://6911bea67686c0e9c20ed80f.mockapi.io";

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
});

export default client;
