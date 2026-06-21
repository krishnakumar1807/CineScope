import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import api from "../api/axiosConfig";

function MoviePage() {

    const location = useLocation();

    const movie = location.state?.movie;

    const [trailerKey, setTrailerKey] =
        useState("");

    useEffect(() => {

        if (movie) {
            getTrailer();
        }

    }, []);

    const getTrailer = async () => {

        try {

            const response =
                await api.get(
                    `/api/tmdb/videos/${movie.id}`
                );

            const videos =
                response.data.results;

            const trailer =
                videos.find(
                    (video) =>
                        video.type === "Trailer"
                );

            if (trailer) {

                setTrailerKey(
                    trailer.key
                );

            }

        } catch (error) {

            console.log(error);

        }
    };

    if (!movie) {

        return (
            <h2 className="text-center mt-5">
                Movie Not Found
            </h2>
        );
    }

    return (

        <div className="container mt-4">

            <div className="row">

                <div className="col-md-4">

                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="img-fluid rounded shadow"
                    />

                </div>

                <div className="col-md-8">

                    <h1>{movie.title}</h1>

                    <p>
                        <strong>Release Date:</strong>
                        {" "}
                        {movie.release_date}
                    </p>

                    <p>
                        <strong>Rating:</strong>
                        {" "}
                        {movie.vote_average}
                    </p>

                    <p>{movie.overview}</p>

                </div>

            </div>

            {trailerKey && (

                <div className="mt-5">

                    <h2>
                        Official Trailer
                    </h2>

                    <div
                        className="ratio ratio-16x9"
                    >

                        <iframe
                            src={`https://www.youtube.com/embed/${trailerKey}`}
                            title="Trailer"
                            allowFullScreen
                        />

                    </div>

                </div>

            )}

        </div>
    );
}

export default MoviePage;