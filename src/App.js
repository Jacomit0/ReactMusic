import { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import SongList from './components/SongList';
import { searchSongs } from './api/musicApi';
import './styles/App.css';

function App() {
  const [songs, setSongs] = useState([]);

  const handleSearch = async (query) => {
    const results = await searchSongs(query);
    setSongs(results);
  };

  return (
    <div className="App">
      <Header />
      <SearchBar onSearch={handleSearch} />
      <SongList songs={songs} />
    </div>
  );
}

export default App;
