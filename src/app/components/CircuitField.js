export function CircuitField({ lines = [], nodes = [] }) {
  return (
    <div className="circuit-field" aria-hidden>
      {lines.map((line, index) => (
        <span
          key={`line-${index}`}
          className="circuit-line"
          style={{
            top: line.top,
            left: line.left,
            width: line.width,
            animationDelay: line.delay,
            animationDuration: line.duration,
          }}
        />
      ))}
      {nodes.map((node, index) => (
        <span
          key={`node-${index}`}
          className="circuit-node"
          style={{
            top: node.top,
            left: node.left,
            animationDelay: node.delay,
          }}
        />
      ))}
    </div>
  );
}
