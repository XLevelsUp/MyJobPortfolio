export default function PortfolioTemplatesPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <main>
      <h1>Choose Template</h1>
      <p>Portfolio ID: {params.id}</p>
    </main>
  );
}
