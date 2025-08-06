import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('notes');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(type, query);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="d-flex justify-content-end align-items-center mb-5 mt-5"
      style={{ fontFamily: 'Segoe UI, sans-serif' }}
    >
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="form-select me-2"
        style={{ width: '150px' }}
      >
        <option value="notes">Notes</option>
        <option value="bookmarks">Bookmarks</option>
      </select>

      <input
        type="text"
        placeholder={`Search ${type}...`}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="form-control me-2"
        style={{ maxWidth: '250px' }}
      />

      <button type="submit" className="btn btn-primary">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
