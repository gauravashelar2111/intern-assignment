import axios from "axios";

export const getProducts = async (
  limit = 10,
  skip = 0,
  search = "",
  category = ""
) => {
  let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

  if (search) {
    url = `https://dummyjson.com/products/search?q=${search}`;
  }

  if (category) {
    url = `https://dummyjson.com/products/category/${category}`;
  }

  const response = await axios.get(url);

  return response.data;
};

export const getSingleProduct = async (id: string) => {
  const response = await axios.get(
    `https://dummyjson.com/products/${id}`
  );

  return response.data;
};