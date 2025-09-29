import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type ContactType = {
  id?: string;
  name: string;
  phone: string;
};

interface IContactsState {
  searchString: string;
  contacts: ContactType[];
}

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
    // addContact(state, action: PayloadAction<ContactType>) {
    //   state.contacts.push(action.payload);
    // },
    // deleteContact(state, action: PayloadAction<string>) {
    //   state.contacts = state.contacts.filter(
    //     (contact) => contact.id !== action.payload,
    //   );
    // },
  },
});

export const { setSearchString } = contactsSlice.actions;
export default contactsSlice.reducer;
