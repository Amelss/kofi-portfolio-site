export default function PageHeader({
  index,
  title,
  lead,
}: {
  index: string;
  title: React.ReactNode;
  lead?: string;
}) {
  return (
    <section className="wrap pb-10 pt-28 md:pt-40">
      <p className="eyebrow">{index}</p>
      <h1 className="display-mega mt-6">{title}</h1>
      {lead && <p className="lead muted mt-8 max-w-[60ch]">{lead}</p>}
    </section>
  );
}
