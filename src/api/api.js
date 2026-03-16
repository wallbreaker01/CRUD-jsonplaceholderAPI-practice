import axios from "axios";

const API = 'https://jsonplaceholder.typicode.com';

export const getPosts = async () =>{
    const response = await axios.get(`${API}/posts`);
    return response.data;
}

export const getPostById = async (id) =>{
    const response = await axios.get(`${API}/posts/${id}`);
    return response.data;
}

export const getUserById = async (id) =>{
    const response = await axios.get(`${API}/users/${id}`);
    return response.data;
}

export const getPostsbyUserId = async (userId) =>{
    const response = await axios.get(`${API}/posts?userId=${userId}`);
    return response.data;
}

export const getComments = async (postId) =>{
    const response = await axios.get(`${API}/posts/${postId}/comments`);
    return response.data;
}

export const getUsers = async () =>{
    const response = await axios.get(`${API}/users`);
    return response.data;
}

export const getPhotos = async () =>{
    const response = await axios.get(`${API}/photos`);
    return response.data;
}

