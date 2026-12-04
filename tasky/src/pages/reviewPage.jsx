import Review from '../components/Review';
import AddReviewForm from '../components/reviewForm';
import { useState, useEffect } from 'react';
import { getReviews, addReview, deleteReview, updateReview } from "../api/tasky-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function ReviewPage() {

  const [reviewState, setReviewState] = useState({ reviews: [] });

  useEffect(() => {
    getReviews().then(reviews => {
      setReviewState({ reviews: reviews });
    });
  }, []);

  const [formState, setFormState] = useState({
    movieName: "",
    dateWatched: "",
    review: "",
    rating: ""
  });

  //console.log(formState);

  const doneHandler = (ReviewIndex) => {
    const reviews = [...reviewState.reviews];
    reviews[ReviewIndex].done = !reviews[ReviewIndex].done;
    updateReview(reviews[ReviewIndex]);
    setReviewState({ reviews });
  }

  const deleteHandler = (ReviewIndex) => {
    const reviews = [...reviewState.reviews];
    const id = reviews[ReviewIndex]._id;
    reviews.splice(ReviewIndex, 1);
    deleteReview(id);
    setReviewState({ reviews });
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "movieName":
        form.movieName = event.target.value;
        break;
      case "dateWatched":
        form.dateWatched = event.target.value;
        break;
      case "review":
        form.review = event.target.value;
        break;
      case "rating":
        form.rating = event.target.value;
        break;
      default:
        form = formState;
    }
    setFormState(form);
  }

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const reviews = reviewState.reviews ? [...reviewState.reviews] : [];
    const form = { ...formState };
    const newReview = await addReview(form);
    reviews.push(newReview);
    setReviewState({ reviews });
  }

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
              done={review.done}
              key={review._id}
              markDone={() => doneHandler(index)}
              deleteReview={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>
      {/* End Task Card Grid */}

      {/* Footer - Add Task Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          <AddReviewForm
            submit={formSubmitHandler}
            change={formChangeHandler}
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default ReviewPage;
