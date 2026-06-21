import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axiosConfig";

function TrailerPage() {

    const { id } = useParams();

    const [trailerKey, setTrailerKey] =
        useState("");

    useEffect(() => {
        getTrailer();
    }, []);

    const getTrailer = async () => {

        try {

            const response =
                await api.get(
                    `/api/tmdb/trailer/${id}`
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

    return (

        <div className="container mt-5">

            <h1 className="mb-4">
                Movie Trailer
            </h1>

            {trailerKey ? (

                <iframe
                    width="100%"
                    height="600"
                    src={`https://www.youtube.com/embed/${trailerKey}`}
                    title="Trailer"
                    allowFullScreen
                />

            ) : (

                <h3>
                    Trailer Not Available
                </h3>

            )}

            <Link
                to="/"
                className="btn btn-secondary mt-3"
            >
                Back Home
            </Link>

        </div>
    );
}

export default TrailerPage;