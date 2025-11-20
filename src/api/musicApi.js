// src/api/musicApi.jsx
export const searchSongs = async (query) => {
  const res = await fetch(
    `https://cors-anywhere.herokuapp.com/https://api.deezer.com/search?q=${query}`,
    {
      headers: {
        'Origin': 'localhost', 
      },
    }
  );

  if (!res.ok) throw new Error('Error fetching music');
  const data = await res.json();
  return data.data;
};

