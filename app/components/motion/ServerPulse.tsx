"use client";

import "./motion.css";


type ServerPulseProps = {
  services?: readonly string[];
  title?: string;
};

type NodePoint = {
  x: number;
  y: number;
  label?: string;
  kind: "hub" | "node";
};

function buildNodes(services: readonly string[]): NodePoint[] {
  const items = services.slice(0, 12);
  // Fixed layout slots around a central hub (viewBox 320x200)
  const slots: Array<{ x: number; y: number }> = [
    { x: 70, y: 52 },
    { x: 160, y: 38 },
    { x: 250, y: 52 },
    { x: 270, y: 110 },
    { x: 250, y: 160 },
    { x: 160, y: 168 },
    { x: 70, y: 160 },
    { x: 50, y: 110 },
    { x: 115, y: 78 },
    { x: 205, y: 78 },
    { x: 205, y: 132 },
    { x: 115, y: 132 },
  ];

  const nodes: NodePoint[] = [{ x: 160, y: 105, kind: "hub" }];
  for (let i = 0; i < items.length; i += 1) {
    const slot = slots[i];
    nodes.push({ x: slot.x, y: slot.y, label: items[i], kind: "node" });
  }
  return nodes;
}

export function ServerPulse({
  services = [],
  title = "LIVE SERVICES",
}: ServerPulseProps) {
  const nodes = buildNodes(services);
  const hub = nodes[0];
  const leaves = nodes.slice(1);

  return (
    <div className="server-pulse" aria-hidden="true" role="presentation">
      <div className="server-pulse-header">
        <span className="server-pulse-indicator" />
        <span className="server-pulse-title">{title}</span>
      </div>

      <div className="server-pulse-grid">
        <svg
          className="server-pulse-svg"
          viewBox="0 0 320 200"
          preserveAspectRatio="xMidYMid meet"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="sp-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* links from hub to nodes */}
          <g className="server-pulse-links">
            {leaves.map((node, i) => (
              <line
                key={`link-${i}-${node.label ?? "n"}`}
                x1={hub.x}
                y1={hub.y}
                x2={node.x}
                y2={node.y}
                className="server-pulse-link"
              />
            ))}
          </g>

          {/* animated pulses traveling along links */}
          <g className="server-pulse-packets">
            {leaves.map((node, i) => (
              <circle
                key={`pkt-${i}-${node.label ?? "n"}`}
                r="2.2"
                className="server-pulse-packet"
                style={{ animationDelay: `${(i * 0.35) % 2.4}s` }}
              >
                <animateMotion
                  dur={`${2.2 + (i % 3) * 0.35}s`}
                  repeatCount="indefinite"
                  path={`M ${hub.x} ${hub.y} L ${node.x} ${node.y}`}
                />
              </circle>
            ))}
          </g>

          {/* leaf nodes */}
          {leaves.map((node, i) => (
            <g
              key={`node-${i}-${node.label ?? "n"}`}
              className="server-pulse-node"
              style={{ animationDelay: `${(i * 0.18) % 1.8}s` }}
            >
              <circle cx={node.x} cy={node.y} r="7" className="server-pulse-node-ring" />
              <circle cx={node.x} cy={node.y} r="3" className="server-pulse-node-dot" />
            </g>
          ))}

          {/* hub */}
          <g className="server-pulse-hub">
            <circle cx={hub.x} cy={hub.y} r="18" className="server-pulse-hub-halo" />
            <circle cx={hub.x} cy={hub.y} r="11" className="server-pulse-node-ring" />
            <circle cx={hub.x} cy={hub.y} r="5" className="server-pulse-node-dot server-pulse-node-dot-core" />
          </g>

          {/* labels */}
          {leaves.map((node, i) =>
            node.label ? (
              <text
                key={`label-${i}-${node.label}`}
                x={node.x}
                y={node.y + (node.y >= hub.y ? 18 : -12)}
                textAnchor="middle"
                className="server-pulse-label"
              >
                {node.label}
              </text>
            ) : null
          )}
        </svg>
      </div>
    </div>
  );
}
