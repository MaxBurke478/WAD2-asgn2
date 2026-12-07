import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import FavoriteIcon from '@mui/icons-material/Favorite';
import DeleteIcon from '@mui/icons-material/Delete';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';





const Review = (props) => {
    


return <Grid
  key={props.id}
  size={{ xs: 12, sm: 6, md: 4 }}
>
  <Card
    sx={{
      backgroundColor: 'lightblue',
      colour: 'white',
      border: '1px solid black',
      borderRadius: '5px',
      padding: '10px',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      transition: '0.2s',
      '&:hover': {
        transform: 'translateY(-4px)',
        borderColor: '#c49724',
        boxShadow: '0 6px 18px rgba(0,0,0,0.25)'
       }
    }}
  >
    <CardHeader
      title={props.movieName}
      subheader={`Reviewed by ${props.username}`}
      sx={{
        backgroundColor: 'white',
        borderRadius: '3px',
        padding: '20px',
        textAlign: 'center'
      }}
    />

    <CardContent>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'baseline',
          mb: 2,
          padding: '20px'
        }}
      >
        <Typography
          component="p"
          variant="subtitle2"
          color="text.primary"
        >
          Watched: {new Date(props.dateWatched).toLocaleDateString()}
        </Typography>
      </Box>

      <Typography
        component="p"
        variant="subtitle1"
        align="center"
        sx={{ fontStyle: 'italic' }}
      >
        {props.review}
      </Typography>
      
<Typography
  component="p"
  variant="subtitle1"
  align="center"
  sx={{
    backgroundColor:
      props.rating === 5 ? "gold" : props.rating === 4 ? "yellow" : "green",
    color: "white",
    padding: "5px",
    borderRadius: "5px",
  }}
>
  Rating: {props.rating}
</Typography>
    </CardContent>

    <CardActions
      sx={{
        justifyContent: 'space-between',
        padding: '12px 8px 4px',
        borderTop: '1px solid rgba(0, 0, 0, 0.12)',
      }}
    >
      {props.showDelete && (
      <Button
        variant="contained"
        size="small"
        color="error"
        onClick={props.deleteReview}
      >
        <DeleteIcon /> Delete
      </Button>
      )}
      <Button
    onClick={props.likeReview}
    color="error">
    <FavoriteIcon />
    {props.likes} Likes
</Button>
    </CardActions>
  </Card>
</Grid>


}
export default Review;