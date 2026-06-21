package krishna.movie.movies;

import java.util.Random;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class TMDBService {

    @Value("${tmdb.api.key}")
    private String apiKey;

    public String getPopularMovies() {

        Random random = new Random();

        int page = random.nextInt(50) + 1;

        String url =
                "https://api.themoviedb.org/3/movie/popular?api_key="
                + apiKey
                + "&page="
                + page;

        RestTemplate restTemplate =
                new RestTemplate();

        return restTemplate.getForObject(
                url,
                String.class);
    }

    public String searchMovies(String query) {

        String url =
                "https://api.themoviedb.org/3/search/movie?api_key="
                + apiKey
                + "&query="
                + query;

        RestTemplate restTemplate = new RestTemplate();

        return restTemplate.getForObject(url, String.class);
    }

    public String getMovieVideos(Long movieId) {

        String url =
                "https://api.themoviedb.org/3/trending/movie/day"
                + movieId
                + "/videos?api_key="
                + apiKey;

        RestTemplate restTemplate = new RestTemplate();

        return restTemplate.getForObject(url, String.class);
    }

    public String getMovieTrailer(String movieId) {

        String url =
                "https://api.themoviedb.org/3/movie/"
                + movieId
                + "/videos?api_key="
                + apiKey;

        RestTemplate restTemplate = new RestTemplate();

        return restTemplate.getForObject(
                url,
                String.class);
    }

    public String getRecommendations(Long movieId) {

        String url =
                "https://api.themoviedb.org/3/movie/"
                + movieId
                + "/recommendations?api_key="
                + apiKey;

        RestTemplate restTemplate =
                new RestTemplate();

        return restTemplate.getForObject(
                url,
                String.class
        );
    }
}