import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/blogs';

export const getBlogs = () => axios.get(API_BASE_URL);

export const getBlogsById = (id) => axios.get(`${API_BASE_URL}/${id}`);

export const searchBlogs = (query) => axios.get(`${API_BASE_URL}?search=${query}`);

export const createBlog = (data) => axios.post(API_BASE_URL, data);

export const updateBlog = (id, data) => axios.put(`${API_BASE_URL}/${id}`, data);

export const deleteBlog = (id) => axios.delete(`${API_BASE_URL}/${id}`);
