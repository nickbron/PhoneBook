import { Box, IconButton, List, ListItem } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useGetContactsQuery } from "~/store/contactsApi";
import { useDeleteContactMutation } from "~/store/contactsApi";
import type { Contact, countOfRecords } from "~/models";
import { useState } from "react";
import CountRecords from "./countRecords";

export default function ContactList() {
  const [count, setCount] = useState<countOfRecords>("");
  const { data = [], error, isLoading } = useGetContactsQuery(count);
  const [deleteContact] = useDeleteContactMutation();

  const handleDeleteItem = async (id: number) => {
    await deleteContact(id).unwrap();
  };

  const handleChange = (count: countOfRecords) => {
    setCount(count);
  };

  return (
    <>
      {error ? (
        <div>Error occurred while fetching contacts.</div>
      ) : isLoading ? (
        <div> Loading...</div>
      ) : data ? (
        <List>
          {data.map((contact: Contact) => (
            <ListItem
              key={contact.id}
              secondaryAction={
                <IconButton
                  edge="end"
                  aria-label="delete"
                  onClick={() => handleDeleteItem(contact.id)}
                >
                  <DeleteIcon />
                </IconButton>
              }
            >
              {contact.name} - {contact.phone}
            </ListItem>
          ))}
        </List>
      ) : null}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
        <CountRecords onChange={handleChange} />
      </Box>
    </>
  );
}
