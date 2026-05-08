import { create } from "zustand";
import { getUsers } from "../servies/userService";

type UserState = {
  users: any[];
  fetchUsers: (
    limit?: number,
    skip?: number,
    search?: string
  ) => Promise<void>;
};

export const useUserStore = create<UserState>(
  (set) => ({
    users: [],
    fetchUsers: async (
      limit = 10,
      skip = 0,
      search = ""
    ) => {
      const data = await getUsers(
        limit,
        skip,
        search
      );

      set({ users: data.users });
    },
  })
);