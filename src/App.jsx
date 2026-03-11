import { useState } from 'react';
import Header from './components/Header';
import PostsGrid from './components/PostsGrid';
import PostModal from './components/PostModal';
import NavMobile from './components/NavMobile';
import './styles/App.css';

function App() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="app">
      <Header 
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
      />
      
      <NavMobile 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />

      <main>
        
        <PostsGrid onPostClick={setSelectedPost} />
      </main>

      {selectedPost && (
        <PostModal 
          post={selectedPost} 
          onClose={() => setSelectedPost(null)} 
        />
      )}
    </div>
  );
}

export default App;