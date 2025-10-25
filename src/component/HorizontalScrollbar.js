import React from "react";
import { Box, Typography, Stack } from "@mui/material";
import BodyPart from "./BodyPart.js";

const HorizontalScrollbar = ({ data }) => {
  return (
    <div>
      {data.map((item) => (
        <Box
          key={item.id || item}
          itemID={item.id || item}
          title={item.id || item}
          m="0 40px "
          sx={{ mr: "40px" }}
        >
       <BodyPart item={item} bodyPart={bodyPart} setBodyPart={setBodyPart} />
        </Box>
      ))}
    </div>
  );
};

export default HorizontalScrollbar;
