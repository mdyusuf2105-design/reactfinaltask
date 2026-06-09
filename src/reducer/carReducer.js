export const carReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];

    case "DELETE":
      return state.filter(
        (car) => car.id !== action.payload
      );

    default:
      return state;
  }
};