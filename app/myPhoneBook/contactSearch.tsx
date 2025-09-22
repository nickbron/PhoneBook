import { TextField } from "@mui/material";
import React from "react";

export default function ContactSearch() {
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {};
  return (
    <>
      <TextField
        label="Search"
        fullWidth
        margin="dense"
        onChange={handleSearchChange}
      />
    </>
  );
}
