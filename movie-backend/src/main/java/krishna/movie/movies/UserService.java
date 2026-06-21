package krishna.movie.movies;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder encoder;

    public User registerUser(
            String username,
            String email,
            String password) {

        User existing =
                userRepository.findByEmail(email);

        if(existing != null) {
            throw new RuntimeException(
                    "Email already exists");
        }

        String encodedPassword =
                encoder.encode(password);

        User user =
                new User(
                        username,
                        email,
                        encodedPassword);

        return userRepository.save(user);
    }
    public User loginUser(
            String email,
            String password) {

        User user =
                userRepository.findByEmail(email);

        if(user == null) {
            throw new RuntimeException(
                    "User not found");
        }

        if(!encoder.matches(
                password,
                user.getPassword())) {

            throw new RuntimeException(
                    "Invalid Password");
        }

        return user;
    }
}