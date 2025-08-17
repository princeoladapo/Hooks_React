import React from 'react'
import { useState } from 'react'

const App = () => {
  const [movies, setMovies] = useState([]);
  const [filterTitle, setFilterTitle] = useState('');
  const [filterRating, setFilterRating] = useState('');
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    rating: ''
  });

  const handleAddMovie = (e) => {
    e.preventDefault();
    setMovies([
      ...movies,
      {
        ...newMovie,
        rating: Number(newMovie.rating)
      }
    ]);
    setNewMovie({ title: '', description: '', rating: '' });
  };

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
    (filterRating ? movie.rating >= Number(filterRating) : true)
  );

  return (
    <div>
      <h1>Movie App</h1>
      <div>
        <h2>Filter</h2>
        <input type="text" placeholder="Title" value={filterTitle} onChange={e => setFilterTitle(e.target.value)}/>

        <input type="number" placeholder="Rating" value={filterRating} onChange={e => setFilterRating(e.target.value)} min={0} max={10}/>

      </div>
      <h2>Add Movie</h2>
      <form onSubmit={handleAddMovie}>
        <input type="text" placeholder="Title" value={newMovie.title} onChange={e => setNewMovie({ ...newMovie, title: e.target.value })} required/>

        <input type="text" placeholder="Description" value={newMovie.description} onChange={e => setNewMovie({ ...newMovie, description: e.target.value })} required/>

        <input type="number" placeholder="Rating" value={newMovie.rating} onChange={e => setNewMovie({ ...newMovie, rating: e.target.value })} min={0} max={10} required/>

        <button type="submit">Add Movie</button>
      </form>
      <div>
        {filteredMovies.map((movie) => (
          <div style={{ border: '1px solid #cccccc3e', margin: '10px', padding: '10px' }}>
            <h3>Tittle: {movie.title}</h3>
            <p>Description: {movie.description}</p>
            <p>Ratings: {movie.rating}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App