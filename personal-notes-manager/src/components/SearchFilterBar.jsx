import React, { useState } from 'react';

const SearchFilterBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const [tags, setTags] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ query, type, tags });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 rounded-lg shadow-md mb-6"
    >
      {/* Search Input */}
      <input
        type="text"
        placeholder="🔍 Search title/content..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* Type Select */}
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="all">All</option>
        <option value="note">Notes</option>
        <option value="bookmark">Bookmarks</option>
      </select>

      {/* Tags Input (only for bookmarks) */}
      {type === 'bookmark' && (
        <input
          type="text"
          placeholder="🏷️ Tags (comma separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      )}

      {/* Submit Button */}
      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
      >
        Search
      </button>
    </form>
  );
};

export default SearchFilterBar;
