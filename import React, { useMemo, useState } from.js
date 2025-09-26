import React, { useMemo, useState } from "react";

// MovieCard: displays one movie
function MovieCard({ movie }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4 flex gap-4 items-start">
      <img
        src={movie.posterURL}
        alt={movie.title}
        className="w-28 h-40 object-cover rounded-xl flex-none"
      />
      <div className="flex-1 space-y-2">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold">{movie.title}</h3>
          <Stars value={movie.rating} />
        </div>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
          {movie.description}
        </p>
      </div>
    </div>
  );
}

// Stars: visual rating component (read-only)
function Stars({ value = 0, onChange, size = "text-xl" }) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);
  return (
    <div className={`flex ${size}`}>
      {stars.map((s) => (
        <button
          type={onChange ? "button" : "button"}
          key={s}
          aria-label={`Set rating to ${s}`}
          onClick={onChange ? () => onChange(s) : undefined}
          className={`mx-0.5 ${onChange ? "cursor-pointer" : "cursor-default"}`}
        >
          <span className={s <= Math.round(value) ? "" : "opacity-30"}>★</span>
        </button>
      ))}
    </div>
  );
}

// MovieList: renders a list of MovieCard
function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">No movies match your filters.</div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {movies.map((m) => (
        <MovieCard key={`${m.title}-${m.posterURL}`} movie={m} />
      ))}
    </div>
  );
}

// Filter: title + minimum rating controls
function Filter({ title, rating, onTitleChange, onRatingChange, onReset }) {
  return (
    <div className="flex flex-col md:flex-row gap-3 md:items-end">
      <div className="flex-1">
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Search by title…"
          className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Min rating</label>
        <div className="flex items-center gap-3">
          <Stars value={rating} onChange={onRatingChange} />
          <span className="text-sm text-gray-500">{rating || 0}/5</span>
        </div>
      </div>
      <button
        onClick={onReset}
        className="rounded-xl border px-3 py-2 hover:bg-gray-50"
      >
        Reset
      </button>
    </div>
  );
}

// AddMovie: simple form to add a new movie
function AddMovie({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState(0);

  const canSubmit = title.trim() && posterURL.trim() && rating > 0;

  function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    onAdd({ title: title.trim(), description: description.trim(), posterURL: posterURL.trim(), rating });
    setTitle("");
    setDescription("");
    setPosterURL("");
    setRating(0);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-4 space-y-3">
      <h3 className="text-lg font-semibold">Add a new movie</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Movie title"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Poster URL *</label>
          <input
            value={posterURL}
            onChange={(e) => setPosterURL(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="https://…"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            rows={3}
            placeholder="Short synopsis…"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Rating *</label>
          <Stars value={rating} onChange={setRating} />
        </div>
      </div>
      <div className="pt-2">
        <button
          type="submit"
          disabled={!canSubmit}
          className="rounded-xl px-4 py-2 bg-indigo-600 text-white disabled:opacity-50"
        >
          Add Movie
        </button>
      </div>
    </form>
  );
}

// Seed data
const INITIAL_MOVIES = [
  {
    title: "Inception",
    description:
      "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea in the mind of a CEO.",
    posterURL:
      "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_UF894,1000_QL80_.jpg",
    rating: 5,
  },
  {
    title: "Interstellar",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    posterURL:
      "https://m.media-amazon.com/images/I/81G+4Z4Z2xL._AC_UF894,1000_QL80_.jpg",
    rating: 4,
  },
  {
    title: "Mr. Robot (S1)",
    description: "A cybersecurity engineer and hacker is recruited by an insurrectionary anarchist.",
    posterURL:
      "https://m.media-amazon.com/images/M/MV5BMjI2NTYwNjk1M15BMl5BanBnXkFtZTgwODk1MDk5NjE@._V1_.jpg",
    rating: 4,
  },
];

export default function App() {
  const [movies, setMovies] = useState(INITIAL_MOVIES);
  const [titleFilter, setTitleFilter] = useState("");
  const [minRating, setMinRating] = useState(0);

  const visibleMovies = useMemo(() => {
    return movies.filter((m) => {
      const matchesTitle = m.title.toLowerCase().includes(titleFilter.toLowerCase());
      const matchesRating = m.rating >= (minRating || 0);
      return matchesTitle && matchesRating;
    });
  }, [movies, titleFilter, minRating]);

  function handleAdd(movie) {
    setMovies((prev) => [movie, ...prev]);
  }

  function resetFilters() {
    setTitleFilter("");
    setMinRating(0);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/80 border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">🎬 My Movie App</h1>
          <div className="text-sm text-gray-500">React Hooks • Filter • Add</div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Filters */}
        <section className="bg-white rounded-2xl shadow p-4">
          <Filter
            title={titleFilter}
            rating={minRating}
            onTitleChange={setTitleFilter}
            onRatingChange={setMinRating}
            onReset={resetFilters}
          />
        </section>

        {/* Add new movie */}
        <AddMovie onAdd={handleAdd} />

        {/* List */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Movies ({visibleMovies.length})</h2>
            <div className="text-sm text-gray-500">Total in library: {movies.length}</div>
          </div>
          <MovieList movies={visibleMovies} />
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-4 py-8 text-center text-xs text-gray-500">
        Built with React functional components & hooks (useState, useMemo)
      </footer>
    </div>
  );
}
