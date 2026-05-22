import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "task",
  initialState: {
    tasks: [],
  },
  reducers: {
    addTask: (state, action) => {
      if (!action.payload.trim()) return;

      state.tasks.push({
        id: Date.now(),
        text: action.payload,
      });
    },
  },
});

export const { addTask } = taskSlice.actions;
export default taskSlice.reducer;