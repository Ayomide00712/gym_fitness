import React from "react";
import { Box } from "@mui/material";
import HeroBanner from "../component/HeroBanner.js";
import SearchExercise from "../component/SearchExercise.js";
import Exercises from "../component/Exercises.js";

const Home = () => {
  const [bodyPart, setBodyPart] = React.useState("all");
  const [exercises, setExercises] = useState([]);
  return (
    <div>
      <Box>
        <HeroBanner />
        <SearchExercise
          setExercises={setExercises}
          bodyPart={bodyPart}
          setBodyPart={setBodyPart}
        />
        <Exercises />
      </Box>
    </div>
  );
};

export default Home;
