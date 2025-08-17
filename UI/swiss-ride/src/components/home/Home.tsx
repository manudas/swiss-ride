import React from "react";
import DateTimeSelector from "@components/date-time-selector/DateTimeSelector";
import AsyncInput from "@components/async-input/AsyncInput";
import { Button, Card, Typography } from "@mui/material";

import "./Home.scss";

const Home: React.FC = () => {
  return (
    <div className="home-form-container">
      <Card
        sx={{
          p: 4,
          maxWidth: 400,
          width: "100%",
          bgcolor: "rgba(255,255,255,0.85)",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          borderRadius: 4,
        }}
        elevation={6}
      >
        <Typography variant="h5" fontWeight="bold">
          Your Private Journey Starts Here
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Book your ride in just a few clicks — personalized, punctual, and
          premium.
        </Typography>

        <DateTimeSelector label="When do you need us?" />
        <AsyncInput label="From where?" fullWidth />
        <AsyncInput label="Where to?" fullWidth />

        <Button variant="contained" size="large" fullWidth>
          Book Now
        </Button>
      </Card>
    </div>
  );
};

export default Home;
