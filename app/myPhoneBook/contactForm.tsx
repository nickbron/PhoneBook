import { Box, Button, TextField } from "@mui/material";
import React from "react";

export default function ContactForm() {
  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {};
  const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {};
  const handleAddContact = () => {};
  return (
    <>
      <TextField
        label="Name"
        fullWidth
        margin="dense"
        onChange={handleNameChange}
      />

      <TextField
        label="Phone number"
        type="tel"
        fullWidth
        margin="dense"
        onChange={handlePhoneChange}
      />

      <Box sx={{ textAlign: "right", mt: 2 }}>
        <Button variant="contained" onClick={handleAddContact}>
          Add Contact
        </Button>
      </Box>
    </>
  );
}
