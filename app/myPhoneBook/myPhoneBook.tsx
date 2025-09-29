import { Typography } from "@mui/material";
import ContactForm from "./contactForm";
import ContactSearch from "./contactSearch";
import ContactList from "./contactList";

export default function MyPhoneBook() {
  return (
    <>
      <Typography variant="h4" gutterBottom>
        Welcome to PhoneBook App
      </Typography>
      <Typography
        variant="h5"
        sx={{ justifyContent: "center", display: "flex", mt: 4, mb: 2 }}
      >
        My Contacts
      </Typography>
      <ContactForm />
      <ContactSearch />
      <ContactList />
    </>
  );
}
