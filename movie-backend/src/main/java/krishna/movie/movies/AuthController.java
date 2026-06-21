package krishna.movie.movies;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public User register(
            @RequestBody RegisterRequest request) {

        return userService.registerUser(
                request.getUsername(),
                request.getEmail(),
                request.getPassword()
        );
    }

    @PostMapping("/login")
    public User login(
            @RequestBody LoginRequest request) {

        return userService.loginUser(
                request.getEmail(),
                request.getPassword()
        );
    }

    @GetMapping("/user/{email}")
    public User getUser(
            @PathVariable String email) {

        return userRepository.findByEmail(email);
    }
}