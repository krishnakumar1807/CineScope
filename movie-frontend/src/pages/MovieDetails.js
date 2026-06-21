import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import api from "../api/axiosConfig";

function MovieDetails() {

    const location = useLocation();
    const movie = location.state?.movie;

    const [recommendations, setRecommendations] =
        useState([]);

    useEffect(() => {

        if (movie) {
            loadRecommendations();
        }

    }, []);

    const loadRecommendations = async () => {

        try {

            const response =
                await api.get(
                    `/api/tmdb/recommendations/${movie.id}`
                );

            setRecommendations(
                response.data.results
            );

        } catch (error) {

            console.log(error);

        }
    };

    if (!movie) {

        return (
            <div className="container mt-5">

                <h2>Movie Not Found</h2>

                <Link
                    to="/"
                    className="btn btn-primary mt-3"
                >
                    Back Home
                </Link>

            </div>
        );
    }

    return (

        <div>

            <div
                style={{
                    backgroundImage:
                        `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minHeight: "50vh",
                    color: "white",
                    display: "flex",
                    alignItems: "center"
                }}
            >

                <div
                    className="container"
                    style={{
                        backgroundColor:
                            "rgba(0,0,0,0.7)",
                        padding: "30px",
                        borderRadius: "10px"
                    }}
                >

                    <h1>{movie.title}</h1>
                    <p>{movie.overview}</p>

                </div>

            </div>

            <div className="container mt-5">

                <div className="row">

                    <div className="col-md-4">

                        <img
                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            alt={movie.title}
                            className="img-fluid rounded shadow"
                        />

                    </div>

                    <div className="col-md-8">

                        <h2>{movie.title}</h2>

                        <h4 className="mt-3">
                            ⭐ Rating: {movie.vote_average}
                        </h4>

                        <h5 className="mt-3">
                            Release Date:
                            {" "}
                            {movie.release_date}
                        </h5>

                        <p className="mt-4">
                            {movie.overview}
                        </p>

                        <Link
                            to={`/review/${movie.id}`}
                            className="btn btn-warning me-3"
                        >
                            Reviews
                        </Link>

                        <Link
                            to={`/trailer/${movie.id}`}
                            className="btn btn-danger me-3"
                        >
                            Watch Trailer
                        </Link>

                        <Link
                            to="/"
                            className="btn btn-secondary"
                        >
                            Back
                        </Link>

                    </div>

                </div>

                <hr className="my-5" />

                <h2 className="mb-4">
                    You May Also Like
                </h2>

                <div className="row">

                    {recommendations
                        ?.slice(0, 8)
                        .map((m) => (

                            <div
                                className="col-md-3 mb-4"
                                key={m.id}
                            >

                                <div
                                    className="card h-100 shadow"
                                >

                                    <img
                                        src={`https://image.tmdb.org/t/p/w500${m.poster_path}`}
                                        alt={m.title}
                                        className="card-img-top"
                                        style={{
                                            height: "350px",
                                            objectFit: "cover"
                                        }}
                                    />

                                    <div
                                        className="card-body"
                                    >

                                        <h6>
                                            {m.title}
                                        </h6>

                                        <Link
                                            to={`/movie/${m.id}`}
                                            state={{
                                                movie: m
                                            }}
                                            className="btn btn-primary btn-sm"
                                        >
                                            Details
                                        </Link>

                                    </div>

                                </div>

                            </div>

                        ))}

                </div>

            </div>

        </div>

    );
}

export default MovieDetails;