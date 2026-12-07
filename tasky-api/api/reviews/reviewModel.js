import mongoose from 'mongoose';

const Schema = mongoose.Schema;


const ReviewSchema = new Schema({
  movieName: { type: String, required: true },
  dateWatched: Date,
  review: String,
  rating: { type: Number, min: 1, max: 5, required: true },
 created_at: Date,
  updated_at: Date,
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    likes: [{ type: Schema.Types.ObjectId, ref: 'User' }]
},

});
const dateValidator = (date) => {
  return date <= new Date(); 
}
ReviewSchema.path("dateWatched").validate(dateValidator);


export default mongoose.model('Review', ReviewSchema);