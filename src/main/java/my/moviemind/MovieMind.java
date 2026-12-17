package my.moviemind;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@SpringBootApplication
@RestController
public class MovieMind {
    public static void main(String[] args) {
        SpringApplication.run(MovieMind.class, args);
    }

    record Preferences(String genre, String mood, int minutes) {}

    @PostMapping("/api/recommendations")
    List<Catalogue.Pick> recommend(@RequestBody Preferences input) {
        if (!Catalogue.genres.contains(input.genre()) || !Catalogue.moods.contains(input.mood())
                || input.minutes() < 1 || input.minutes() > 600) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        }
        return Catalogue.rank(input);
    }
}
