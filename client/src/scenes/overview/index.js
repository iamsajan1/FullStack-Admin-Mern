import React, { useState } from "react";
import { useGetSalesQuery } from "../../state/api";
import { Box, FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import Header from "../../components/Header";
import OverViewChart from "../../components/OverViewChart";

const Overview = () => {
  const [view, setView] = useState("units");


  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title="OVERVIEW"
        subtitle="Overview of overall sales and profit"
      />
      <Box height="75vh">
        <FormControl sx={{ mt: "1rem" }}>
          <InputLabel>View</InputLabel>
          <Select value={view} onChange={(e) => setView(e.target.value)}>
            <MenuItem value="sales">Sales Revenue</MenuItem>
            <MenuItem value="units">Units Sold</MenuItem>
          </Select>
        </FormControl>
        <OverViewChart view={view}  />
      </Box>
    </Box>
  );
};

export default Overview;
