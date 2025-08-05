import React from "react";
import { CardMedia, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import { useNavigate } from "react-router-dom";

function TruckCard({ branch }) {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/branches/${branch._id}`);
  };
  return (
    <Card sx={{ width: "20%", margin: "10px" , cursor: "pointer" }} onClick={handleClick}>
      <CardMedia
        component="img"
        height="140"
        image={require("../assets/food-truck.jpg")}
        alt="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {branch.name}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default TruckCard;
