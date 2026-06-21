import { useParams } from "react-router-dom";
import ReactPlayer from "react-player";

function Trailer() {

    const { trailerLink } = useParams();

    return (

        <div
            style={{
                display: "flex",
                justifyContent: "center",
                marginTop: "30px"
            }}
        >

            <ReactPlayer
                controls
                url={decodeURIComponent(trailerLink)}
            />

        </div>

    );
}

export default Trailer;