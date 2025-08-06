const API_URL = 'http://localhost:5000/api/bookmarks';

export const getAllBookmarks = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Failed to fetch bookmarks');
  return response.json();
};

export const createBookmark = async (bookmarkData) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bookmarkData),
  });

  if (!response.ok) throw new Error('Failed to create bookmark');
  return response.json();
};

export const deleteBookmark = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) throw new Error('Failed to delete bookmark');
  return response.json();
};


export const updateBookmark = async (id, bookmarkData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bookmarkData),
  });

  if (!response.ok) throw new Error('Failed to update bookmark');
  return response.json();
};
