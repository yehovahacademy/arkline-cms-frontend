export default function HeroSection({ content }) {
  const { title, image, description } = content;
  return (
    <section className="site-hero">
      <h2>{title}</h2>
      <img src={image} alt="" className="site-hero-image" />
      <p>{description}</p>
    </section>
  );
}
