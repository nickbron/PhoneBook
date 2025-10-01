import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IContact, IContactsState } from "~/models";

const initialState: IContactsState = {
  searchString: "",
  contacts: [],
};

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    setSearchString(state, action: PayloadAction<string>) {
      state.searchString = action.payload;
    },
  },
});

export const { setSearchString } = contactsSlice.actions;
export default contactsSlice.reducer;
