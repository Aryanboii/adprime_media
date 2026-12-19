/** Orange scrolling strip between sections. */
export default function Ticker({ words, reverse = false }) {
  const list = [...words, ...words, ...words, ...words];
  return (
    <div className={"mq" + (reverse ? " r" : "")}>
      <div>{list.map((w, i) => <span key={i}>{w} ✦</span>)}</div>
    </div>
  );
}
