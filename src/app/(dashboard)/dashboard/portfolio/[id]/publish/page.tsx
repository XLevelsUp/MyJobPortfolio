export default function PublishPortfolioPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <main>
      <h1>Publish Portfolio</h1>
      <p>Portfolio ID: {params.id}</p>
    </main>
  );
}
