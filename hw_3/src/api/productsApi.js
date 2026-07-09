import axios from "axios";

const API = "https://2ae61cde2e21f8bf.mokky.dev/products";

export const getProducts = async () => {
  const response = await axios.get(API);
  return response.data;
};

export const addProduct = async (product) => {
  const response = await axios.post(API, product);
  return response.data;
};

export const deleteProduct = async (id) => {
  await axios.delete(`${API}/${id}`);
};