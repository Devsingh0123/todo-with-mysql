import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

// create todo
export const createTodo = createAsyncThunk(
  "todos/createTodo",
  async (todoData, thunkAPI) => {
    console.log("TODO DATA:", todoData);
    try {
      const response = await api.post("createtodo", todoData);

      console.log("CREATE RESPONSE:", response.data);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  },
);

// fetch all todos
export const fetchTodos = createAsyncThunk(
  "todos/fetchTodos",

  async (_, thunkAPI) => {
    console.log("Thunk started");

    try {
      console.log("Before API call");

      const response = await api.get("/alltodos");

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
  },
);
// get single todo
export const fetchSingleTodo = createAsyncThunk(
  "todos/fetchSingleTodo",

  async (id, thunkAPI) => {
    try {
      const response = await api.get(`/singletodo/${id}`);

      console.log("SINGLE TODO:", response.data);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
  },
);

// update todo
export const updateTodo = createAsyncThunk(
  "todos/updateTodo",

  async ({ id, completed }, thunkAPI) => {
    try {
      const response = await api.put(
        `/updatetodo/${id}`,

        { completed },
      );

      console.log("UPDATE RESPONSE:", response.data);

      return {
        id,
        completed,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
  },
);

// delete todo
export const deleteTodo = createAsyncThunk(
  "todos/deleteTodo",

  async (id, thunkAPI) => {
    try {
      const response = await api.delete(`/deletetodo/${id}`);

      console.log("DELETE RESPONSE:", response.data);

      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
  },
);

const initialState = {
  todos: [],
  singleTodo: null,
  loading: false,
  error: null,
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fatch todos
      .addCase(fetchTodos.pending, (state, action) => {
        state.loading = true;
      })

      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
      })

      .addCase(fetchTodos.rejected, (state, action) => {
        console.log("rejected STATE");
        console.log("State:", state);
        console.log("Action:", action);
        console.log("Payload:", action.payload);
        state.loading = false;
        state.error = action.payload;
      })

      //   create todo
      .addCase(createTodo.pending, (state) => {
        state.loading = true;
      })

      .addCase(createTodo.fulfilled, (state, action) => {
        state.loading = false;
      })

      .addCase(createTodo.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      // single todo
      .addCase(fetchSingleTodo.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchSingleTodo.fulfilled, (state, action) => {
        state.loading = false;

        state.singleTodo = action.payload;
      })

      .addCase(fetchSingleTodo.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })
      // update todo
      .addCase(updateTodo.pending, (state) => {
        state.loading = true;
      })

      .addCase(updateTodo.fulfilled, (state, action) => {
        state.loading = false;

        state.todos = state.todos.map((todo) =>
          todo.id === action.payload.id
            ? {
                ...todo,
                completed: action.payload.completed,
              }
            : todo,
        );
      })

      .addCase(updateTodo.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      // delete todo
      .addCase(deleteTodo.pending, (state) => {
        state.loading = true;
      })

      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.loading = false;

        state.todos = state.todos.filter((todo) => todo.id !== action.payload);
      })

      .addCase(deleteTodo.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });
  },
});

export default todoSlice.reducer;
