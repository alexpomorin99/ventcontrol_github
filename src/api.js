import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4001";

export const getProjects = () =>
  axios.get(`${API_URL}/api/projects`).then(r => r.data);

export const getProject = id =>
  axios.get(`${API_URL}/api/projects/${id}`).then(r => r.data);

export const getPurchases = projectId =>
  axios
    .get(`${API_URL}/api/purchases`, { params: { projectId } })
    .then(r => r.data);
