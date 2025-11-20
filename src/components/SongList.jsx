// src/components/SongList.jsx
import SongItem from './SongItem';

const SongList = ({ songs }) => {
  if (!songs.length) return <p>No hay resultados aún 🎧</p>;

  return (
    <div className="song-list flex flex-wrap gap-4 justify-center">
      {songs.map((song) => (
        <SongItem key={song.id} song={song} />
      ))}
    </div>
  );
};

export default SongList;
