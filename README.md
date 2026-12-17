# MovieMind

SCSE3103 Cognitive Computing · Group 3 · Phase 2

MovieMind suggests films for a genre, mood and viewing window. This proof of concept runs a plain HTML, CSS and JavaScript interface and a Java Spring Boot API on one server. It uses 17 fictional fixtures and deterministic matching. MovieLens ingestion, clustering and fuzzy inference are still planned.

## Run locally

With JDK 21 and Maven 3.9+ on your PATH, run these commands from the repository root.

```sh
mvn test
mvn spring-boot:run
```

Open [MovieMind](http://localhost:8080/). Keep Maven running while using the app. To build a standalone JAR, run `mvn package`, then `java -jar target/moviemind-0.1.0-SNAPSHOT.jar`.

Try **Adventure**, **Uplifting** and **105 minutes**. The Sky Beyond Pine Lake should come first. Change the limit to 60 to see the empty state.

## Project map

| Path | Purpose |
| --- | --- |
| frontend/ | Finder, results, original landscape and motion assets from design-taste-frontend |
| src/main/java/my/moviemind/ | HTTP controller and demo ranker |
| src/main/resources/demo.csv | Fictional data for repeatable tests |
| src/test/ | Spring MVC integration tests |
| [Phase 2 design notes](docs/design.md) | Interface contract, proposed data plan, risks and open decisions |

The app loads Funnel Display and Funnel Sans from Google Fonts with system fallbacks. Movie preferences go only to the local API.
