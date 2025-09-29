import { Box, FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";
import { useState } from "react";
import type { countOfRecords } from "~/models";

export default function CountRecords({
  onChange,
}: {
  onChange: (value: countOfRecords) => void;
}) {
  const [count, setCount] = useState<countOfRecords>("");
  const handleChange = (event: SelectChangeEvent<typeof count>) => {
    onChange(event.target.value);
    setCount(event.target.value);
  };

  return (
    <Box sx={{ minWidth: 100 }}>
      <FormControl fullWidth margin="dense">
        <Select value={count} displayEmpty onChange={handleChange}>
          <MenuItem value={10}>10</MenuItem>
          <MenuItem value={20}>20</MenuItem>
          <MenuItem value={30}>30</MenuItem>
          <MenuItem value="">All</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
