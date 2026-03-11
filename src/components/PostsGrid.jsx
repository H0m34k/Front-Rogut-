import { useState, useEffect } from 'react';
import PostCard from './PostCard';

const API_URL = 'https://cloud.codesupply.co/endpoint/react/data.json';

function PostsGrid({ onPostClick }) {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

  const filtered = posts.filter((p) => {
    const q = search.toLowerCase();
    return p.title.toLowerCase().includes(q) || p.text.toLowerCase().includes(q);
  });

  return (
    <section className="posts-section">
      <div className="container">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="posts-empty">Loading...</p>
        ) : filtered.length === 0 ? (
          <p className="posts-empty">No posts found.</p>
        ) : (
          <div className="posts-grid">
            {filtered.map((post, i) => (
              <PostCard key={i} post={post} onClick={() => onPostClick(post)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default PostsGrid;
