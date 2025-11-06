import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  places: [],
  visitedPlaces: [],
  loading: false,
  error: null,
};

export const placesSlice = createSlice({
  name: "places",
  initialState,
  reducers: {
    setPlaces: (state, action) => {
      state.places = action.payload;
    },
    toggleVisited: (state, action) => {
      const placeId = action.payload;
      if (state.visitedPlaces.includes(placeId)) {
        state.visitedPlaces = state.visitedPlaces.filter(
          (id) => id !== placeId
        );
      } else {
        state.visitedPlaces.push(placeId);
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setPlaces, toggleVisited, setLoading, setError } =
  placesSlice.actions;
export default placesSlice.reducer;
