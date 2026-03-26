import axios from "axios";

const API = axios.create({
  baseURL: "ecommerce-backend-production-0489.up.railway.app/api"
});

export default API;
