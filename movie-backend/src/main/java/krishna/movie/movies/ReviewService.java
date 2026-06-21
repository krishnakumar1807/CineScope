package krishna.movie.movies;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    public Review createReview(
            String reviewBody,
            String movieId,
            String username) {

        Review review =
                new Review(
                        reviewBody,
                        movieId);
        review.setUsername(username);

        return reviewRepository.save(review);
    }

    public List<Review> getReviewsByMovieId(
            String movieId) {

        return reviewRepository.findByMovieId(
                movieId);
    }
}