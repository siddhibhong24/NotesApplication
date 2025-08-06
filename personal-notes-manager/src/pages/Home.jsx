import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SearchFilterBar from './components/SearchFilterBar';

const App = () => {
  const [items, setItems] = useState([]);

  const fetchContent = async (filters = {}) => {
    try {
      const { query, type, tags } = filters;
      let url = '';

      if (query && type === 'note') {
        url = `/api/search?type=note&query=${query}`;
      } else if (type === 'bookmark' && tags) {
        url = `/api/search?type=bookmark&tags=${tags}`;
      } else {
        url = `/api/content?type=${type || 'all'}`;
      }

      const res = await axios.get(url);
      setItems(res.data);
    } catch (error) {
      console.error("Error fetching data:", error.message);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Notes & Bookmarks</h1>
      <SearchFilterBar onSearch={fetchContent} />
      
      {items.length === 0 ? (
        <p>No results found.</p>
      ) : (
        items.map((item) => (
          <div key={item._id} style={{ border: '1px solid gray', marginBottom: '10px', padding: '10px' }}>
            <h3>{item.title || item.url}</h3>
            {item.content && <p>{item.content}</p>}
            {item.tags && <p><strong>Tags:</strong> {item.tags.join(', ')}</p>}
          </div>
        ))
      )}
    </div>
  );
};

export default App;
