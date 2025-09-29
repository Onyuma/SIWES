import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "users",
  initialState: {
    userDetails: {
      fullName: "Onyuma John",
      emailAddress: "johonyumaudu@gmail.com",
      mobileNumber: "09060314292",
      accountStatus: "Active",
      gender: "Male",
    },
  },
  reducers: {
    updateMobileNumber: (state, action) => {
      state.userDetails.mobileNumber = action.payload.mobileNumber;
    },
  },
});

export const updateMobileNumber = userSlice.actions.updateMobileNumber;
export default userSlice.reducer;
