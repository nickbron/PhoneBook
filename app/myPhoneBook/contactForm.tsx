import { Box, Button, TextField } from "@mui/material";
import React from "react";
import { useAppDispatch, useAppSelector } from "~/hook";
import { resetForm, setName, setPhone } from "~/store";
import { useAddContactMutation } from "~/store/contactsApi";

export default function ContactForm() {
  const dispatch = useAppDispatch();
  const ContactForm = useAppSelector((state) => state.contactForm);
  const [addContact, { isError }] = useAddContactMutation();

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setName(event.target.value));
  };
  const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setPhone(event.target.value));
  };
  const handleAddContact = async () => {
    if (ContactForm) {
      await addContact({
        ...ContactForm,
        id: crypto.randomUUID(),
      }).unwrap;
      dispatch(resetForm());
    }
  };

  return (
    <>
      <TextField
        label="Name"
        fullWidth
        margin="dense"
        value={ContactForm.name}
        onChange={handleNameChange}
      />

      <TextField
        label="Phone number"
        type="tel"
        fullWidth
        margin="dense"
        value={ContactForm.phone}
        onChange={handlePhoneChange}
      />

      <Box sx={{ textAlign: "right", mt: 2, mb: 2 }}>
        <Button variant="contained" onClick={handleAddContact}>
          Add Contact
        </Button>
      </Box>
    </>
  );
}
