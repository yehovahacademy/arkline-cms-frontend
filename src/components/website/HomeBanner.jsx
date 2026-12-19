export default function HomeBanner({ content }) {
  const { image, title, subtitle } = content;
  return (
    <section className="site-banner" style={{ backgroundImage: `url(${image})` }}>
      <div className="site-banner-text">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}
