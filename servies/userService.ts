import axios from "axios";

export const getUsers = async (
  limit = 10,
  skip = 0,
  search = ""
) => {
  const url = search
    ? `https://dummyjson.com/users/search?q=${search}`
    : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;

  const response = await axios.get(url);

  return response.data;
};

export const getSingleUser = async (id: string) => {
  const response = await axios.get(
    `https://dummyjson.com/users/${id}`
  );

  return response.data;
};