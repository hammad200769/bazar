export default function InfoPage({ title, children }) {
  return (
    <section className="info-page">
      <h1>{title}</h1>
      <div>{children}</div>
    </section>
  );
}