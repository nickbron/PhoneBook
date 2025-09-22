import type { Route } from "./+types/home";
import MyPhoneBook from "~/myPhoneBook/myPhoneBook";
import { Container } from "@mui/material";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <>
      <Container
        maxWidth="sm"
        sx={{
          height: "80vh",
          marginTop: "48px",
        }}
      >
        <MyPhoneBook />
      </Container>
    </>
  );
}
