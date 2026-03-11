function PostCard({ post, onClick }) {
  return (
    <article className="post-card" onClick={onClick}>
      <div className="post-card__img-wrap">
        <img
          src={post.img}
          srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
          alt={post.title}
          loading="lazy"
        />
      </div>

      <div className="post-card__body">
        <span className="post-card__tag">{post.tags}</span>
        <h2 className="post-card__title">{post.title}</h2>
        <p className="post-card__text">{post.text}</p>
        <div className="post-card__meta">
          <span>{post.autor}</span>
          <span className="post-card__meta-sep">·</span>
          <span>{post.date}</span>
          <span className="post-card__meta-sep">·</span>
          <span>{post.views} views</span>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
