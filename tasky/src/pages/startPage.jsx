import { useContext,useState,useEffect } from "react";
import { AuthContext } from '../contexts/authContext';
import { Link } from "react-router";
import { Container, Typography,Grid } from "@mui/material";
import Review from '../components/Review';
import {getReviews, likeReview  } from '../api/tasky-api';

const StartPage = () => {
    const context = useContext(AuthContext);
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        if (context.isAuthenticated) {
            getReviews().then(reviews => {
                setReviews(reviews);
            });
        }else {
            setReviews([]);
        }
    }, [context.isAuthenticated]);

const likeHandler = async (id) => {
    await likeReview(id);
    const updatedReviews = await getReviews();
    setReviews(updatedReviews);
};

    return (
        <Container sx={{ textAlign: 'center' }}>
            {context.isAuthenticated ? (
                <>
                <Typography variant="h6">
                    Welcome {context.userName}! View your <Link to="/reviews/mine">Reviews</Link> or your <Link to="/profile">Profile</Link>.
                </Typography>,
                <Typography variant="h6">
                    All movie reviews from other users:
                </Typography>,
                <Grid container spacing={2}>
                    {reviews.map((review) => (
                        <Review
                            key={review._id}
                            movieName={review.movieName}
                            dateWatched={review.dateWatched}
                            review={review.review}
                            rating={review.rating}
                            username={review.userId?.username}
                            likes={review.likes?.length || 0}
                            likeReview={() => likeHandler(review._id)}
                        />
                 ))}
                </Grid>
                </>
            ) : (
                <Typography variant="h6">
                    <Link to="/login">Login</Link> or <Link to="/signup">Signup</Link> to create reviews!!
                </Typography>
            )}
        </Container>
    );
};

export default StartPage;
