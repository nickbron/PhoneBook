import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IContact } from "~/models";

const initialState: IContact = {
  name: "",
  phone: "",
};

const contactFormSlice = createSlice({
  name: "contactForm",
  initialState,
  reducers: {
    setName(state, action: PayloadAction<string>) {
      state.name = action.payload;
    },
    setPhone(state, action: PayloadAction<string>) {
      state.phone = action.payload;
    },
    resetForm(state) {
      state.name = "";
      state.phone = "";
    },
  },
});
export const { setName, setPhone, resetForm } = contactFormSlice.actions;
export default contactFormSlice.reducer;
