import Review from '../components/Review';
import AddReviewForm from '../components/reviewForm';
import { useState, useEffect } from 'react';
import { getLikedReviews, addReview, deleteReview } from "../api/tasky-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function LikedReviewPage() {

  const [reviewState, setReviewState] = useState({ reviews: [] });

  useEffect(() => {
    getLikedReviews().then(reviews => {
      setReviewState({ reviews: reviews });
    });
  }, []);


  //console.log(formState);

  return (
    <>
      {/* Task Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {reviewState.reviews.map((review, index) => (
            <Review
              movieName={review.movieName}
              dateWatched={review.dateWatched}
              review={review.review}
              rating={review.rating}
              key={review._id}
              username={review.userId?.username}
              likes={review.likes?.length || 0}
            />
          ))}
        </Grid>
      </Container>
      {/* End Task Card Grid */}

    </>
  );
}

export default LikedReviewPage;
