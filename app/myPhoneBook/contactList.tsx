import { Box, IconButton, List, ListItem } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useGetContactsQuery } from "~/store/contactsApi";
import { useDeleteContactMutation } from "~/store/contactsApi";
import type { countOfRecords, IContact } from "~/models";
import { useState } from "react";
import CountRecords from "./countRecords";
import { useAppSelector } from "~/hook";

export default function ContactList() {
  const [count, setCount] = useState<countOfRecords>("");
  const { data = [], error, isLoading } = useGetContactsQuery(count);
  const searchString = useAppSelector((state) => state.contacts.searchString);
  const [deleteContact] = useDeleteContactMutation();

  const filteredData = data.filter((contact: IContact) =>
    contact.name.toLowerCase().includes(searchString.toLowerCase()),
  );

  const handleDeleteItem = async (id: number | undefined) => {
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
      ) : data.length > 0 ? (
        <List>
          {filteredData.map((contact: IContact) => (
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
