import { create } from "zustand";
import toast from "react-hot-toast";
import { mockApiCall } from "../features/board/mockApi";

export const useBoardStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem("user")) || null,
  tasks: [],

  login: (username) => {
    localStorage.setItem("user", JSON.stringify(username));
    set({ user: username });
  },

  logout: () => {
    localStorage.removeItem("user");
    set({ user: null });
  },

  addTask: async (title) => {
    const newTask = {
      id: Date.now().toString(),
      title,
      status: "todo",
    };

    const previous = get().tasks;

    // optimistic update
    set({ tasks: [...previous, newTask] });

    try {
      await mockApiCall();
    } catch {
      set({ tasks: previous });
      toast.error("Failed to add task");
    }
  },

  deleteTask: async (id) => {
    const previous = get().tasks;

    set({ tasks: previous.filter((t) => t.id !== id) });

    try {
      await mockApiCall();
    } catch {
      set({ tasks: previous });
      toast.error("Failed to delete task");
    }
  },

  moveTask: async (id, newStatus) => {
    const previous = get().tasks;

    set({
      tasks: previous.map((t) =>
        t.id === id ? { ...t, status: newStatus } : t
      ),
    });

    try {
      await mockApiCall();
    } catch {
      set({ tasks: previous });
      toast.error("Failed to move task");
    }
  },
}));
