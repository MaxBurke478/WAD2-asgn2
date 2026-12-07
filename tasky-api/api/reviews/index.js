import express from 'express';
import Review from './reviewModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); // eslint-disable-line


//get all reviews
router.get('/', async (req, res) => {
    const reviews = await Review.find().populate('userId', 'username').sort({ created_at: -1 });
    res.status(200).json(reviews);
});

// Get a user's reviews
router.get('/mine', async (req, res) => {
    console.log(req.user);
    const reviews = await Review.find({ userId: `${req.user._id}`});
    res.status(200).json(reviews);
});

//get a users liked reviews
router.get('/liked', async (req, res) => {
    const reviews = await Review.find({
        likes: req.user._id
    })
    .populate('userId', 'username');

    res.status(200).json(reviews);
});


// create a task
router.post('/', asyncHandler(async (req, res) => {
    const newReview = req.body;
    newReview.userId = req.user._id;
    const review = await Review(newReview).save();
    res.status(201).json(review);
}));

// Get a user's tasks
router.get('/user/:uid', async (req, res) => {
    const reviews = await Review.find({ userId: `${req.params.uid}`});
    res.status(200).json(reviews);
});



// Update Task
router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Review.updateOne({
        _id: req.params.id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code:200, msg: 'Review Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Review' });
    }
});

// delete Review
router.delete('/:id', async (req, res) => {
    const result = await Review.deleteOne({
        _id: req.params.id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Review' });
    }
});

//adds a user to the likes array of a review
router.post('/:id/like', async (req, res) => {
    const review = await Review.findByIdAndUpdate(
        req.params.id,
        {
            $addToSet: { likes: req.user._id }
        },
        { new: true }
    );
    if (!review) {
        return res.status(404).json({ msg: 'Review not found' });
    }
    res.status(200).json(review);
});

//removes a users like from the review
router.delete('/:id/like', async (req, res) => {
    const review = await Review.findByIdAndUpdate(
        req.params.id,
        {
            $pull: { likes: req.user._id }
        },
        { new: true }
    );
    if (!review) {
        return res.status(404).json({ msg: 'Review not found' });
    }
    res.status(200).json(review);
});



export default router;
