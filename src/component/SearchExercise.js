import React, { useEffect, useState } from "react";

import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { exerciseOptions, fetchData } from "../utils/fetchData.js"; 
import HorizontalScrollbar from "./HorizontalScrollbar.js";

const SearchExercise = ({setExercises, bodyPart, setBodyPart}) => {

    const [search, setSearch] = useState('');
    
    const [bodyParts, setBodyParts] = useState([]);

    useEffect(() => {
        const fetchExercisesData = async () => {
            const bodyPartsData = await fetchData(
                "https://exercisedb.p.rapidapi.com/exercises/bodyPartList",
                exerciseOptions
            );
            setBodyParts(['all', ...bodyPartsData]);
           
        }

        fetchExercisesData();
    }, []);

    const  handleSearch = async () =>{
         if(search){
            const exerciseData = await fetch(
              "https://exercisedb.p.rapidapi.com/exercises",
                exerciseOptions
            );  
            const searchedExercises = exerciseData.filter(
                (exercise) => exercise.name.toLowerCase().includes(search) ||
                 exercise.target.toLowerCase().includes(search) || 
                 exercise.equipment.toLowerCase().includes(search) ||
                 exercise.bodyPart.toLowerCase().includes(search)
            );

            setSearch('');
            setExercises(searchedExercises);

            console.log(exerciseData)
         }
    }

  return (
    <Stack alignItems="center" mt="37px" justifyContent="center" p="20px">
      <Typography
        fontWeight={700}
        sx={{ fontSize: { lg: "44px", xs: "30px" } }}
        mb="50px"
        textAlign="center"
      >
        Awesome Exercises You <br /> Should Know
      </Typography>
      <Box position="relative" mb="72px">
        <TextField
          height="76px"
          value={search}
          onChange={(e) => setSearch(e.target.value.toLowerCase())}
          placeholder="Search Exercises"
          type="text"
          sx={{
            input: { fontWeight: "700", border: "none", borderRadius: "4px" },
            width: { lg: "800px", xs: "350px" },
            backgroundColor: "#fff",
            borderRadius: "40px",
          }}
        />
        <Button
          className="search-btn"
          sx={{
            ml: "10px",
            bgcolor: "#FF2625",
            color: "#fff",
            // borderRadius: "40px",
            padding: "12px 24px",
            textTransform: "none",
            width: { lg: "175px", xs: "100px" },
            fontSize: { lg: "20px", xs: "14px" },
            height: "56px",
            position: "absolute",
            right: "0",

            "&:hover": { bgcolor: "#FF2625" },
          }}
          onClick={handleSearch}
         >
          Search
        </Button>
      </Box>
      <Box sx={{ position: "relative", width: "100%", p: "20px" }}>
          <HorizontalScrollbar data={bodyParts} bodyPart={bodyPart} setBodyPart={setBodyPart}   />
      </Box>
    </Stack>
  );
};

export default SearchExercise;
