import { TextField } from "@mui/material";
import React, { use } from "react";
import { useAppDispatch } from "~/hook";

export default function ContactSearch() {
  const dispatch = useAppDispatch();

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "contacts/setSearchString", payload: event.target.value });
  };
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
