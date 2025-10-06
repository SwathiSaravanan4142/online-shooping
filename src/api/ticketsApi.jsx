import axios from "axios";

const API_URL = "https://fakestoreapi.com/products"; // Replace with your ticket API

export const getTickets = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (error) {
    console.error("Error fetching tickets:", error);
    return [];
  }
};
