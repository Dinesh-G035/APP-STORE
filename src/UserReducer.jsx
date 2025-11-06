const initialState = {
  username: null,
};
const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        username: action.payload.username,
      };
    case "LOGOUT":
      return {
        ...state,
        username: null,
      };
    default:
      return state;
  }
};
export default userReducer;
