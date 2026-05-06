console.log(
  'This script populates some test movies to your database. Specify database as argument - e.g.: node populatedb "mongodb+srv://..."'
);

const userArgs = process.argv.slice(2);

const Movie = require("./models/movie");

const movies = [];
const directors = [];
const releases = [];

const mongoose = require("mongoose");

const mongoDB = userArgs[0];

main().catch((err) => console.log(err));

async function main() {
  console.log("Debug: About to connect");
  await mongoose.connect(mongoDB);
  console.log("Debug: Connected");

  await createDirectors();
  await createReleases();
  await createMovies();

  console.log("Debug: Closing mongoose");
  await mongoose.connection.close();
}


async function movieCreate(index, title, summary, imdb_note, director, release) {
  const moviedetail = {
    title,
    summary,
    director,
    imdb_note,
    release,
  };

  const movie = new Movie(moviedetail);
  await movie.save();

  movies[index] = movie;
  console.log(`Added movie: ${title}`);
}

async function directorCreate(index, first_name, last_name, lifespan) {
  const director = {
    name: `${first_name} ${last_name}`,
    lifespan,
  };

  directors[index] = director;
  console.log(`Added director: ${director.name}`);
}

async function releaseCreate(index, date) {
  releases[index] = date;
  console.log(`Added release: ${date}`);
}


async function createDirectors() {
  console.log("Adding directors");

  await Promise.all([
    directorCreate(0, "Wes", "Craven", "1939-2015"),
    directorCreate(1, "Kevin", "Williamson", "1965-"),
    directorCreate(2, "Rob", "Reiner", "1947-"),
    directorCreate(3, "David", "Fincher", "1962-"),
    directorCreate(4, "Quentin", "Tarantino", "1963-"),
  ]);
}

async function createReleases() {
  console.log("Adding releases");

  await Promise.all([
    releaseCreate(0, "1996"),
    releaseCreate(1, "2023"),
  ]);
}

async function createMovies() {
  console.log("Adding Movies");

  await Promise.all([
    movieCreate(
      0,
      "Scream",
      "Sidney Prescott is targeted by a mysterious killer.",
      ["7.4"],
      directors[0].name,
      releases[0]
    ),
    movieCreate(
      1,
      "Scream 7",
      "Sidney Prescott faces a new wave of terror.",
      ["6.5"],
      directors[1].name,
      releases[1]
    ),
    movieCreate(
      2,
      "Stand by Me",
      "Four boys go on a journey to find a missing boy.",
      ["8.1"],
      directors[2].name,
      releases[0]
    ),
    movieCreate(
      3,
      "Fight Club",
      "An underground fight club spirals out of control.",
      ["8.8"],
      directors[3].name,
      releases[0]
    ),
    movieCreate(
      4,
      "Test Movie 1",
      "Summary of test movie 1",
      ["5.0"],
      directors[4].name,
      releases[0]
    ),
    movieCreate(
      5,
      "Test Movie 2",
      "Summary of test movie 2",
      ["6.0"],
      directors[4].name,
      "2024"
    ),
  ]);
}