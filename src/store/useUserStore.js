import { create } from "zustand";

const useUserStore = create((set) => ({
  post: [],
  loading: false,
  error: null,
  fetchPost: async () => {
    set({ loading: true, error: null });
    try {
      const resp = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await resp.json();
      set({
        post: data,
        loading: false,
      });
    } catch (error) {
      console.log(error);
      set({
        error: "Failed to fetch post",
        loading: false,
      });
    }
  },
}));

export default useUserStore;
