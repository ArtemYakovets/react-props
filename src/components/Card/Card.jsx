import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button
} from "@mui/material";

function ProfileCard({ title, description, image }) {

  function handleClick() {
    alert(title);
  }

  return (
    <Card sx={{ maxWidth: 350 }}>

      <CardMedia
        component="img"
        height="220"
        image={image}
        alt={title}
      />

      <CardContent>

        <Typography
          gutterBottom
          variant="h5"
        >
          {title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          {description}
        </Typography>

        <Button
          variant="contained"
          sx={{ marginTop: 2 }}
          onClick={handleClick}
        >
          Дізнатися більше
        </Button>

      </CardContent>

    </Card>
  );
}

export default ProfileCard;