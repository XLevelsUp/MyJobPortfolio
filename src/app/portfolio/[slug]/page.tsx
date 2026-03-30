export default function PublicPortfolioPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <main>
      <h1>Public Portfolio</h1>
      <p>Slug: {params.slug}</p>
    </main>
  );
}
