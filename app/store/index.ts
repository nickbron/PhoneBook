import { configureStore } from "@reduxjs/toolkit";
import contactFormReducer, {
  setName,
  setPhone,
  resetForm,
} from "./slices/contactFormSlice";
import contactReducer, { setSearchString } from "./slices/contactsSlice";
import { contactsApi } from "./contactsApi";

const store = configureStore({
  reducer: {
    contactForm: contactFormReducer,
    contacts: contactReducer,
    [contactsApi.reducerPath]: contactsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(contactsApi.middleware),
});

export { store, setName, setPhone, resetForm, setSearchString };

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
