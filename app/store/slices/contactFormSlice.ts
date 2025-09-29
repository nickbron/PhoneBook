import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface IcontactFormState {
  name: string;
  phone: string;
}

const initialState: IcontactFormState = {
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
