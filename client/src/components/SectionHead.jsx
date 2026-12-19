/** Shared section header: numbered label, big title, short description. */
export default function SectionHead({ num, label, title, desc }) {
  return (
    <div className="sh rv">
      <div>
        <span className="lab"><b>{num}</b> {label}</span>
        <h2>{title}</h2>
      </div>
      <p className="sd">{desc}</p>
    </div>
  );
}
