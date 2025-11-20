import Waveform from './Waveform';

const SongItem = ({ song }) => {


  return (
    <div className="song-card bg-white rounded-xl shadow-md p-4 text-center w-64">
      <img
        src={song.album.cover_medium || song.album.cover}
        alt={song.title}
        className="rounded-md w-full mb-3"
      />
      <h3 className="text-lg font-semibold">{song.title}</h3>
      <p className="text-sm text-gray-600">{song.artist.name}</p>

      {song.preview ? (
        <div className="mt-2">
          <Waveform audioUrl={song.preview} />
        </div>
      ) : (
        <p style={{ color: 'gray' }}>Sin preview disponible</p>
      )}


    </div>
  );
};

export default SongItem;
