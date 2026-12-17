package my.moviemind;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;
import org.springframework.core.io.ClassPathResource;

final class Catalogue {
    static final List<String> genres = Arrays.asList("Any", "Adventure", "Comedy", "Drama", "Romance", "Sci-Fi", "Thriller");
    static final List<String> moods = Arrays.asList("Any", "Uplifting", "Relaxing", "Exciting", "Emotional", "Suspenseful");
    private static final List<Movie> movies = load();

    record Movie(String title, String genre, String mood, int minutes) {}
    record Pick(Movie movie, String reason, int matches) {}

    // Demo fixture only. Its four fields cannot contain commas or quotes.
    private static List<Movie> load() {
        try (var stream = new ClassPathResource("demo.csv").getInputStream();
             var reader = new BufferedReader(new InputStreamReader(stream, StandardCharsets.UTF_8))) {
            return reader.lines().skip(1).map(line -> {
                String[] row = line.split(",", -1);
                if (row.length != 4 || row[0].isBlank() || !genres.contains(row[1]) || !moods.contains(row[2])
                        || Integer.parseInt(row[3]) <= 0) throw new IllegalStateException("Invalid demo movie");
                return new Movie(row[0], row[1], row[2], Integer.parseInt(row[3]));
            }).toList();
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    static List<Pick> rank(MovieMind.Preferences input) {
        return movies.stream().filter(movie -> movie.minutes() <= input.minutes())
            .map(movie -> {
                boolean genre = movie.genre().equals(input.genre());
                boolean mood = movie.mood().equals(input.mood());
                String reason = genre && mood ? "Matches your genre and mood"
                    : genre ? "Matches your genre" : mood ? "Matches your mood"
                    : "Fits your time limit";
                return new Pick(movie, reason, (genre ? 1 : 0) + (mood ? 1 : 0));
            })
            .filter(pick -> pick.matches() > 0 || ("Any".equals(input.genre()) && "Any".equals(input.mood())))
            .sorted(Comparator.comparingInt(Pick::matches).reversed()
                    .thenComparing(pick -> pick.movie().minutes()))
            .limit(10).toList();
    }
}
