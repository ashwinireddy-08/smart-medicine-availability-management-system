import axios from "axios";

const API = "http://localhost:8082/medicine";

export const getAllMedicines = () => axios.get(`${API}/all`);
export const addMedicine = (data) => axios.post(`${API}/add`, data);
export const deleteMedicine = (id) => axios.delete(`${API}/delete/${id}`);
export const getLowStock = () => axios.get(`${API}/low-stock`);
export const getExpiry = () => axios.get(`${API}/expiry-alert`);
export const searchMedicine = (name) => axios.get(`${API}/search?name=${name}`);