import { useEffect } from 'react';

function PostModal({ post, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>

        <img
          className="modal__img"
          src={post.img}
          srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
          alt={post.title}
        />

        <div className="modal__body">
          <span className="modal__tag">{post.tags}</span>
          <h2 className="modal__title">{post.title}</h2>
          <p className="modal__text">{post.text}</p>
          <div className="modal__meta">
            <span>{post.autor}</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.views} views</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostModal;
