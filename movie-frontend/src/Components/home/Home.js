import React from "react";
import { Link } from "react-router-dom";

function Home({
    movies,
    searchTerm,
    setSearchTerm,
    searchMovies
}) {

    const featuredMovie = movies[0];

    return (
        <div>

            {featuredMovie && (

                <div
                    style={{
                        backgroundImage: `url(https://image.tmdb.org/t/p/original${featuredMovie.backdrop_path})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        height: "80vh",
                        color: "white",
                        display: "flex",
                        alignItems: "center"
                    }}
                >

                    <div
                        className="container"
                        style={{
                            backgroundColor: "rgba(0,0,0,0.6)",
                            padding: "30px",
                            borderRadius: "10px"
                        }}
                    >

                        <h1
                            style={{
                                fontSize: "4rem"
                            }}
                        >
                            {featuredMovie.title}
                        </h1>

                        <p
                            style={{
                                maxWidth: "700px"
                            }}
                        >
                            {featuredMovie.overview}
                        </p>

                        <Link
                            to={`/movie/${featuredMovie.id}`}
                            state={{
                                movie: featuredMovie
                            }}
                            className="btn btn-danger me-3"
                        >
                            View Details
                        </Link>

                        <Link
                            to={`/review/${featuredMovie.id}`}
                            className="btn btn-warning"
                        >
                            Reviews
                        </Link>

                    </div>

                </div>

            )}

            <div className="container mt-5">

                <h1 className="text-center mb-4">
                    Trending Movies
                </h1>

                <div className="row mb-4">

                    <div className="col-md-8">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search movie..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(
                                    e.target.value
                                )
                            }
                        />

                    </div>

                    <div className="col-md-4">

                        <button
                            className="btn btn-success w-100"
                            onClick={searchMovies}
                        >
                            Search
                        </button>

                    </div>

                </div>

                <div className="row">

                    {movies?.map((movie) => (

                        <div
                            className="col-md-3 mb-4"
                            key={movie.id}
                        >

                            <div
                                className="card h-100 shadow"
                            >

                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                    alt={movie.title}
                                    className="card-img-top"
                                    style={{
                                        height: "450px",
                                        objectFit: "cover"
                                    }}
                                />

                                <div
                                    className="card-body"
                                >

                                    <h5>
                                        {movie.title}
                                    </h5>

                                    <p>
                                        ⭐ {movie.vote_average}
                                    </p>

                                    <div className="d-flex gap-2">

                                        <Link
                                            to={`/movie/${movie.id}`}
                                            state={{
                                                movie
                                            }}
                                            className="btn btn-primary"
                                        >
                                            Details
                                        </Link>

                                        <Link
                                            to={`/review/${movie.id}`}
                                            className="btn btn-warning"
                                        >
                                            Reviews
                                        </Link>

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}

export default Home;