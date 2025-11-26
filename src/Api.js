import axios from "axios";

// =========================
// MAIN AXIOS INSTANCE
// =========================
const API = axios.create({
  baseURL: "http://192.168.1.21:5000", 
});

// =========================
// USER AUTH APIs
// =========================

// Login
export const loginUser = (data) => API.post("/login", data);

// Signup
export const signupUser = (data) => API.post("/signup", data);

// Get a single user
export const getUserDetails = (id) => API.get(`/user/${id}`);


// =========================
// PROFILE APIs
// =========================

// Update profile (with image upload to cloudinary on backend)
export const updateProfile = (formData) =>
  API.put("/updateprofile", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });


// =========================
// PRODUCT APIs
// =========================

// All featured products
export const getFeaturedProducts = () => API.get("/feature");

// Single product by ID
export const getSingleProduct = (id) => API.get(`/products/${id}`);

// All categories
export const getCategories = () => API.get("/categories");


// Optional — Export axios instance
export default API;
