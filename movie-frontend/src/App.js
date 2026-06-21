import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./Components/home/Home";
import MovieDetails from "./pages/MovieDetails";
import ReviewPage from "./pages/ReviewPage";
import TrailerPage from "./pages/TrailerPage";
import LoginPage from "./pages/LoginPage";
import Header from "./Components/Header/Header";
import ProfilePage from "./pages/ProfilePage";
import RegisterPage from "./pages/RegisterPage";

import api from "./api/axiosConfig";

function App() {

    const [movies, setMovies] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        getMovies();
    }, []);

    const getMovies = async () => {

        try {

            const response =
                await api.get("/api/tmdb/popular");

            setMovies(response.data.results);

        } catch (error) {

            console.log(error);

        }
    };

    const searchMovies = async () => {

        if (!searchTerm.trim()) {

            getMovies();

            return;
        }

        try {

            const response =
                await api.get(
                    `/api/tmdb/search?query=${searchTerm}`
                );

            setMovies(response.data.results);

        } catch (error) {

            console.log(error);

        }
    };

    return (

        <BrowserRouter>

            <Header />

            <Routes>

    <Route
        path="/"
        element={
            <Home
                movies={movies}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                searchMovies={searchMovies}
            />
        }
    />

    <Route
        path="/login"
        element={<LoginPage />}
    />

    <Route
        path="/register"
        element={<RegisterPage />}
    />

    <Route
        path="/movie/:id"
        element={<MovieDetails />}
    />

    <Route
        path="/review/:imdbId"
        element={<ReviewPage />}
    />

    <Route
        path="/trailer/:id"
        element={<TrailerPage />}
    />
    <Route
    path="/profile"
    element={<ProfilePage />}
/>

</Routes>

        </BrowserRouter>
    );
}

export default App;