package my.moviemind;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class MovieMindTest {
    @Autowired MockMvc mvc;

    ResultActions request(String genre, String mood, String time) throws Exception {
        String body = """
            {"genre":"%s","mood":"%s","minutes":%s}
            """.formatted(genre, mood, time);
        return mvc.perform(post("/api/recommendations").contentType("application/json").content(body));
    }

    @Test void servesFinder() throws Exception {
        mvc.perform(get("/index.html")).andExpect(status().isOk());
        mvc.perform(get("/demo.csv")).andExpect(status().isNotFound());
    }

    @Test void ranksExactMatchFirstAndIncludesBoundary() throws Exception {
        request("Adventure", "Uplifting", "105").andExpect(status().isOk())
            .andExpect(jsonPath("$[0].movie.minutes").value(105))
            .andExpect(jsonPath("$[0].reason").value("Matches your genre and mood"))
            .andExpect(jsonPath("$[1].movie.minutes").value(79))
            .andExpect(jsonPath("$.length()").value(4));
    }

    @Test void respectsLimitAndEmptyResults() throws Exception {
        request("Any","Any","600").andExpect(jsonPath("$.length()").value(10));
        request("Any","Any","78").andExpect(content().json("[]"));
        request("Drama","Emotional","80").andExpect(content().json("[]"));
    }

    @Test void rejectsInvalidInput() throws Exception {
        for (String time : new String[]{"0", "-1", "601", "90.5", "null"})
            request("Any","Any",time).andExpect(status().isBadRequest());
        request("Unknown","Any","90").andExpect(status().isBadRequest());
        request("Any","Unknown","90").andExpect(status().isBadRequest());
    }
}
