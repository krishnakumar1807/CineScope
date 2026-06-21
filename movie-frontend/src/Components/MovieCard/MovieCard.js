import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {

    return (
        <Card
            style={{
                width: "18rem",
                margin: "15px"
            }}
        >
            <Card.Img
                variant="top"
                src={movie.poster}
                style={{
                    height: "400px",
                    objectFit: "cover"
                }}
            />

            <Card.Body>

                <Card.Title>
                    {movie.title}
                </Card.Title>

                <Card.Text>
                    Release Date: {movie.releaseDate}
                </Card.Text>

                <Link to={`/review/${movie.imdbId}`}>
                    <Button variant="primary">
                        Reviews
                    </Button>
                </Link>

                {" "}

                <Link
                    to={`/trailer/${encodeURIComponent(movie.trailerLink)}`}
                >
                    <Button variant="danger">
                        Trailer
                    </Button>
                </Link>

            </Card.Body>
        </Card>
    );
}

export default MovieCard;