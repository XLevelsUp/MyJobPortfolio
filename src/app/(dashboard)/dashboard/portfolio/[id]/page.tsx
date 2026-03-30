export default function PortfolioEditorPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <main>
      <h1>Portfolio Editor</h1>
      <p>Portfolio ID: {params.id}</p>
    </main>
  );
}
