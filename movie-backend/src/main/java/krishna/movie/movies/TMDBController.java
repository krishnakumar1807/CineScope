package krishna.movie.movies;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class TMDBController {

    @Autowired
    private TMDBService tmdbService;

    @GetMapping("/api/tmdb/popular")
    public String popularMovies() {
        return tmdbService.getPopularMovies();
    }

    @GetMapping("/api/tmdb/search")
    public String searchMovies(
            @RequestParam String query) {

        return tmdbService.searchMovies(query);
    }

    @GetMapping("/api/tmdb/videos/{movieId}")
    public String getVideos(
            @PathVariable Long movieId) {

        return tmdbService.getMovieVideos(movieId);
    }

    @GetMapping("/api/tmdb/trailer/{movieId}")
    public String getTrailer(
            @PathVariable String movieId) {

        return tmdbService.getMovieTrailer(movieId);
    }

    @GetMapping("/api/tmdb/recommendations/{movieId}")
    public String getRecommendations(
            @PathVariable Long movieId) {

        return tmdbService.getRecommendations(movieId);
    }
    
}