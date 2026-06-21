import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";
function ReviewPage() {

  const { imdbId } = useParams();
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [reviewBody, setReviewBody] = useState("");

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {

    try {

      const response =
        await api.get(
          `/api/v1/reviews/${imdbId}`
        );

      setReviews(response.data);

    } catch (error) {

      console.log(error);

    }
  };

 const submitReview = async () => {

    const user =
        JSON.parse(localStorage.getItem("user"));

    if (!user) {

        alert("Please login first");

        navigate("/login");

        return;
    }

    try {

        await api.post("/api/v1/reviews", {
    reviewBody,
    movieId: imdbId,
    username: user.username
});

    } catch(error) {

        console.log(error);

    }
};

  return (

    <div className="container mt-5">

      <h2>Movie Reviews</h2>

      <div className="mb-3">

        <textarea
          className="form-control"
          rows="4"
          value={reviewBody}
          onChange={(e) =>
            setReviewBody(e.target.value)
          }
          placeholder="Write your review..."
        />

      </div>

      <button
        className="btn btn-success mb-4"
        onClick={submitReview}
      >
        Submit Review
      </button>

      <h4>All Reviews</h4>

      {reviews.length === 0 ? (

        <p>No reviews yet.</p>

      ) : (

        reviews.map((review, index) => (

          <div
            key={index}
            className="card mb-3"
          >

           <div className="card-body">

    <h6>👤 {review.username}</h6>

    <hr />

    {review.body}


</div>

          </div>

        ))

      )}

    </div>

  );
}

export default ReviewPage;