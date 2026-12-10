import React from "react";

const PALETTE = [
  { stroke: "#2563eb", fill: "#eff6ff", text: "#1e40af" },
  { stroke: "#7c3aed", fill: "#f5f3ff", text: "#5b21b6" },
  { stroke: "#059669", fill: "#ecfdf5", text: "#065f46" },
  { stroke: "#d97706", fill: "#fffbeb", text: "#92400e" },
  { stroke: "#dc2626", fill: "#fef2f2", text: "#991b1b" },
  { stroke: "#0891b2", fill: "#ecfeff", text: "#155e75" },
];

const CURVE_COLORS = ["#2563eb", "#dc2626", "#059669", "#7c3aed", "#d97706"];

const truncate = (str, max = 30) => {
  const s = String(str ?? "").trim();
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
};

const wrapLines = (str, maxChars = 18, maxLines = 2) => {
  const words = String(str ?? "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const lines = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if ((`${current} ${word}`).length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current) lines.push(current);
  if (lines.length > maxLines) {
    return lines.slice(0, maxLines);
  }
  return lines.map((l) => truncate(l, maxChars + 2));
};

function FlowDiagram({ diagram }) {
  const nodes = Array.isArray(diagram.nodes) ? diagram.nodes.slice(0, 7) : [];
  if (!nodes.length) return null;

  const perRow = nodes.length <= 4 ? nodes.length : Math.ceil(nodes.length / 2);
  const rows = [];
  for (let i = 0; i < nodes.length; i += perRow) {
    rows.push(nodes.slice(i, i + perRow));
  }

  const boxW = 152;
  const boxH = 74;
  const gapX = 34;
  const gapY = 44;
  const padX = 24;
  const padY = 24;
  const svgW = Math.max(420, padX * 2 + perRow * boxW + (perRow - 1) * gapX);
  const svgH = padY * 2 + rows.length * boxH + (rows.length - 1) * gapY;

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      className="lrn-diagram-svg"
      role="img"
      aria-label={diagram.title || "Flow diagram"}
    >
      <defs>
        <marker
          id="lrn-flow-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb" />
        </marker>
      </defs>

      {rows.map((row, rIdx) => {
        const rowW = row.length * boxW + (row.length - 1) * gapX;
        const startX = (svgW - rowW) / 2;
        const y = padY + rIdx * (boxH + gapY);

        return (
          <g key={rIdx}>
            {row.map((node, cIdx) => {
              const globalIdx = rIdx * perRow + cIdx;
              const x = startX + cIdx * (boxW + gapX);
              const color = PALETTE[globalIdx % PALETTE.length];
              const subLines = wrapLines(node.sub, 22, 2);

              return (
                <g key={globalIdx}>
                  <rect
                    x={x}
                    y={y}
                    width={boxW}
                    height={boxH}
                    rx="12"
                    className="lrn-svg-box"
                    fill={color.fill}
                    stroke={color.stroke}
                    strokeWidth="2"
                  />
                  <circle cx={x + 16} cy={y + 16} r="9" fill={color.stroke} />
                  <text
                    x={x + 16}
                    y={y + 20}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {globalIdx + 1}
                  </text>
                  <text
                    x={x + boxW / 2 + 6}
                    y={y + 24}
                    textAnchor="middle"
                    fill={color.text}
                    fontSize="11.5"
                    fontWeight="700"
                    className="lrn-svg-label"
                  >
                    {truncate(node.label, 20)}
                  </text>
                  {subLines.map((line, li) => (
                    <text
                      key={li}
                      x={x + boxW / 2}
                      y={y + 44 + li * 13}
                      textAnchor="middle"
                      fill="#475569"
                      fontSize="9.5"
                      className="lrn-svg-sub"
                    >
                      {line}
                    </text>
                  ))}

                  {cIdx < row.length - 1 && (
                    <line
                      x1={x + boxW + 2}
                      y1={y + boxH / 2}
                      x2={x + boxW + gapX - 5}
                      y2={y + boxH / 2}
                      stroke="#2563eb"
                      strokeWidth="2"
                      markerEnd="url(#lrn-flow-arrow)"
                    />
                  )}
                </g>
              );
            })}

            {rIdx < rows.length - 1 && (
              <path
                d={`M ${startX + rowW - boxW / 2} ${y + boxH + 2} L ${startX + rowW - boxW / 2} ${y + boxH + gapY / 2} L ${svgW / 2 - ((rows[rIdx + 1].length * boxW + (rows[rIdx + 1].length - 1) * gapX) / 2) + boxW / 2} ${y + boxH + gapY / 2} L ${svgW / 2 - ((rows[rIdx + 1].length * boxW + (rows[rIdx + 1].length - 1) * gapX) / 2) + boxW / 2} ${y + boxH + gapY - 5}`}
                fill="none"
                stroke="#2563eb"
                strokeWidth="2"
                strokeDasharray="4 3"
                markerEnd="url(#lrn-flow-arrow)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function CycleDiagram({ diagram }) {
  const nodes = Array.isArray(diagram.nodes) ? diagram.nodes.slice(0, 6) : [];
  if (!nodes.length) return null;

  const svgW = 560;
  const svgH = 340;
  const cx = svgW / 2;
  const cy = svgH / 2;
  const rx = 185;
  const ry = 112;
  const boxW = 136;
  const boxH = 56;

  const positions = nodes.map((_, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / nodes.length;
    return {
      x: cx + rx * Math.cos(angle),
      y: cy + ry * Math.sin(angle),
      angle,
    };
  });

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      className="lrn-diagram-svg"
      role="img"
      aria-label={diagram.title || "Cycle diagram"}
    >
      <defs>
        <marker
          id="lrn-cycle-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb" />
        </marker>
      </defs>

      <ellipse
        cx={cx}
        cy={cy}
        rx={rx - 22}
        ry={ry - 16}
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="2"
        strokeDasharray="6 5"
      />

      {diagram.center && (
        <g>
          <circle
            cx={cx}
            cy={cy}
            r="48"
            fill="#eff6ff"
            stroke="#2563eb"
            strokeWidth="2"
            className="lrn-svg-box"
          />
          {wrapLines(diagram.center, 14, 2).map((line, i, arr) => (
            <text
              key={i}
              x={cx}
              y={cy + (i - (arr.length - 1) / 2) * 14 + 4}
              textAnchor="middle"
              fill="#1e40af"
              fontSize="11"
              fontWeight="700"
              className="lrn-svg-label"
            >
              {line}
            </text>
          ))}
        </g>
      )}

      {positions.map((pos, i) => {
        const next = positions[(i + 1) % positions.length];
        const midAngle = pos.angle + Math.PI / nodes.length;
        const arcR = 0.88;
        const ctrlX = cx + rx * arcR * Math.cos(midAngle);
        const ctrlY = cy + ry * arcR * Math.sin(midAngle);
        const dx = next.x - pos.x;
        const dy = next.y - pos.y;
        const dist = Math.hypot(dx, dy) || 1;
        const x1 = pos.x + (dx / dist) * 52;
        const y1 = pos.y + (dy / dist) * 30;
        const x2 = next.x - (dx / dist) * 56;
        const y2 = next.y - (dy / dist) * 34;

        return (
          <path
            key={`arc-${i}`}
            d={`M ${x1} ${y1} Q ${ctrlX} ${ctrlY} ${x2} ${y2}`}
            fill="none"
            stroke="#2563eb"
            strokeWidth="2"
            markerEnd="url(#lrn-cycle-arrow)"
          />
        );
      })}

      {nodes.map((node, i) => {
        const { x, y } = positions[i];
        const color = PALETTE[i % PALETTE.length];
        const subLines = wrapLines(node.sub, 20, 2);

        return (
          <g key={i}>
            <rect
              x={x - boxW / 2}
              y={y - boxH / 2}
              width={boxW}
              height={boxH}
              rx="10"
              fill={color.fill}
              stroke={color.stroke}
              strokeWidth="2"
              className="lrn-svg-box"
            />
            <text
              x={x}
              y={y - 8}
              textAnchor="middle"
              fill={color.text}
              fontSize="11"
              fontWeight="700"
              className="lrn-svg-label"
            >
              {truncate(node.label, 21)}
            </text>
            {subLines.map((line, li) => (
              <text
                key={li}
                x={x}
                y={y + 8 + li * 12}
                textAnchor="middle"
                fill="#475569"
                fontSize="9"
                className="lrn-svg-sub"
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function HierarchyDiagram({ diagram }) {
  const root = diagram.root || { label: diagram.title || "Overview", sub: "" };
  const branches = Array.isArray(diagram.nodes) ? diagram.nodes.slice(0, 5) : [];
  if (!branches.length) return null;

  const colW = 148;
  const gap = 18;
  const padX = 20;
  const svgW = Math.max(460, padX * 2 + branches.length * colW + (branches.length - 1) * gap);
  const maxChildren = Math.max(0, ...branches.map((b) => (b.children || []).slice(0, 4).length));
  const rootY = 18;
  const rootH = 52;
  const branchY = 104;
  const branchH = 54;
  const childStartY = 174;
  const childH = 26;
  const childGap = 8;
  const svgH = Math.max(
    185,
    childStartY + maxChildren * (childH + childGap) + 18,
  );

  const totalRowW = branches.length * colW + (branches.length - 1) * gap;
  const startX = (svgW - totalRowW) / 2;
  const rootX = svgW / 2;
  const midY = rootY + rootH + 18;

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      className="lrn-diagram-svg"
      role="img"
      aria-label={diagram.title || "Hierarchy diagram"}
    >
      {/* Root box */}
      <rect
        x={rootX - 115}
        y={rootY}
        width="230"
        height={rootH}
        rx="12"
        fill="#1d4ed8"
        stroke="#1e40af"
        strokeWidth="2"
      />
      <text
        x={rootX}
        y={rootY + (root.sub ? 22 : 31)}
        textAnchor="middle"
        fill="#ffffff"
        fontSize="12.5"
        fontWeight="700"
      >
        {truncate(root.label, 26)}
      </text>
      {root.sub && (
        <text
          x={rootX}
          y={rootY + 39}
          textAnchor="middle"
          fill="#dbeafe"
          fontSize="9.5"
        >
          {truncate(root.sub, 38)}
        </text>
      )}

      {/* Stem from root */}
      <line x1={rootX} y1={rootY + rootH} x2={rootX} y2={midY} stroke="#64748b" strokeWidth="2" />
      {branches.length > 1 && (
        <line
          x1={startX + colW / 2}
          y1={midY}
          x2={startX + totalRowW - colW / 2}
          y2={midY}
          stroke="#64748b"
          strokeWidth="2"
        />
      )}

      {branches.map((branch, idx) => {
        const bx = startX + idx * (colW + gap);
        const bcx = bx + colW / 2;
        const color = PALETTE[idx % PALETTE.length];
        const children = Array.isArray(branch.children) ? branch.children.slice(0, 4) : [];

        return (
          <g key={idx}>
            <line x1={bcx} y1={midY} x2={bcx} y2={branchY} stroke="#64748b" strokeWidth="2" />
            <rect
              x={bx}
              y={branchY}
              width={colW}
              height={branchH}
              rx="10"
              fill={color.fill}
              stroke={color.stroke}
              strokeWidth="2"
              className="lrn-svg-box"
            />
            <text
              x={bcx}
              y={branchY + (branch.sub ? 22 : 31)}
              textAnchor="middle"
              fill={color.text}
              fontSize="11"
              fontWeight="700"
              className="lrn-svg-label"
            >
              {truncate(branch.label, 21)}
            </text>
            {branch.sub && (
              <text
                x={bcx}
                y={branchY + 40}
                textAnchor="middle"
                fill="#475569"
                fontSize="9"
                className="lrn-svg-sub"
              >
                {truncate(branch.sub, 24)}
              </text>
            )}

            {children.length > 0 && (
              <line
                x1={bcx}
                y1={branchY + branchH}
                x2={bcx}
                y2={childStartY}
                stroke={color.stroke}
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
            )}

            {children.map((child, ci) => {
              const cy = childStartY + ci * (childH + childGap);
              return (
                <g key={ci}>
                  <rect
                    x={bx + 6}
                    y={cy}
                    width={colW - 12}
                    height={childH}
                    rx="7"
                    fill="#ffffff"
                    stroke="#cbd5e1"
                    strokeWidth="1.2"
                    className="lrn-svg-child"
                  />
                  <text
                    x={bcx}
                    y={cy + 16.5}
                    textAnchor="middle"
                    fill="#334155"
                    fontSize="9.5"
                    className="lrn-svg-sub"
                  >
                    {truncate(child, 22)}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function GraphDiagram({ diagram }) {
  const curves = Array.isArray(diagram.curves) ? diagram.curves : [];
  if (!curves.length) return null;

  const svgW = 580;
  const svgH = 310;
  const padL = 62;
  const padR = 30;
  const padT = 26;
  const padB = 54;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const allPts = curves.flatMap((c) => (Array.isArray(c.points) ? c.points : []));
  const maxDataX = Math.max(1, ...allPts.map((p) => Number(p[0]) || 0));
  const maxDataY = Math.max(1, ...allPts.map((p) => Number(p[1]) || 0));
  const xMax = Number(diagram.xMax) > 0 ? Number(diagram.xMax) : maxDataX;
  const yMax = Number(diagram.yMax) > 0 ? Number(diagram.yMax) : maxDataY;

  const toX = (x) => padL + (Math.max(0, Math.min(xMax, Number(x) || 0)) / xMax) * plotW;
  const toY = (y) => padT + plotH - (Math.max(0, Math.min(yMax, Number(y) || 0)) / yMax) * plotH;

  const shadeSpec = diagram.shade;
  let shadePath = "";
  if (shadeSpec && curves[shadeSpec.curve || 0]?.points?.length >= 2) {
    const srcPts = curves[shadeSpec.curve || 0].points;
    const fromX = Number(shadeSpec.from ?? 0);
    const toXVal = Number(shadeSpec.to ?? xMax);
    const filtered = srcPts.filter(([x]) => x >= fromX && x <= toXVal);
    if (filtered.length >= 2) {
      const top = filtered.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`).join(" ");
      shadePath = `${top} L ${toX(filtered[filtered.length - 1][0]).toFixed(1)} ${toY(0).toFixed(1)} L ${toX(filtered[0][0]).toFixed(1)} ${toY(0).toFixed(1)} Z`;
    }
  }

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      className="lrn-diagram-svg"
      role="img"
      aria-label={diagram.title || "Graph diagram"}
    >
      {/* Grid lines */}
      {[0.25, 0.5, 0.75, 1].map((frac) => (
        <g key={frac}>
          <line
            x1={padL}
            y1={padT + plotH * (1 - frac)}
            x2={padL + plotW}
            y2={padT + plotH * (1 - frac)}
            stroke="#e2e8f0"
            strokeWidth="1"
            className="lrn-svg-grid"
          />
          <line
            x1={padL + plotW * frac}
            y1={padT}
            x2={padL + plotW * frac}
            y2={padT + plotH}
            stroke="#e2e8f0"
            strokeWidth="1"
            className="lrn-svg-grid"
          />
        </g>
      ))}

      {/* Shaded area */}
      {shadePath && <path d={shadePath} fill="rgba(37, 99, 235, 0.16)" />}

      {/* Axes */}
      <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#334155" strokeWidth="2" className="lrn-svg-axis" />
      <line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} stroke="#334155" strokeWidth="2" className="lrn-svg-axis" />

      {/* Axis labels */}
      <text
        x={padL + plotW / 2}
        y={svgH - 14}
        textAnchor="middle"
        fill="#334155"
        fontSize="11.5"
        fontWeight="700"
        className="lrn-svg-sub"
      >
        {diagram.xLabel || "X"}
      </text>
      <text
        x={18}
        y={padT + plotH / 2}
        textAnchor="middle"
        fill="#334155"
        fontSize="11.5"
        fontWeight="700"
        transform={`rotate(-90 18 ${padT + plotH / 2})`}
        className="lrn-svg-sub"
      >
        {diagram.yLabel || "Y"}
      </text>

      {/* Curves */}
      {curves.map((curve, cIdx) => {
        const pts = Array.isArray(curve.points) ? curve.points : [];
        if (pts.length < 2) return null;
        const color = CURVE_COLORS[cIdx % CURVE_COLORS.length];
        const pathD = pts
          .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`)
          .join(" ");
        const lastPt = pts[pts.length - 1];

        return (
          <g key={cIdx}>
            <path
              d={pathD}
              fill="none"
              stroke={color}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={curve.dashed ? "6 4" : undefined}
            />
            {curve.label && (
              <text
                x={Math.min(svgW - 10, toX(lastPt[0]) - 4)}
                y={Math.max(padT + 12, toY(lastPt[1]) - 8)}
                textAnchor="end"
                fill={color}
                fontSize="10.5"
                fontWeight="700"
              >
                {truncate(curve.label, 22)}
              </text>
            )}
          </g>
        );
      })}

      {/* Markers */}
      {(Array.isArray(diagram.markers) ? diagram.markers : []).map((m, i) => {
        const mx = toX(m.x);
        const my = toY(m.y);
        return (
          <g key={i}>
            <line x1={mx} y1={my} x2={mx} y2={padT + plotH} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1={padL} y1={my} x2={mx} y2={my} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx={mx} cy={my} r="5" fill="#1e293b" stroke="#ffffff" strokeWidth="1.8" />
            {m.label && (
              <text
                x={Math.min(svgW - 14, mx + 8)}
                y={Math.max(padT + 14, my - 8)}
                fill="#0f172a"
                fontSize="10"
                fontWeight="700"
                className="lrn-svg-label"
              >
                {truncate(m.label, 22)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function VennDiagram({ diagram }) {
  const sets = Array.isArray(diagram.sets) ? diagram.sets : [];
  const left = sets[0] || { label: "Set A", only: [] };
  const right = sets[1] || { label: "Set B", only: [] };
  const both = Array.isArray(diagram.both) ? diagram.both : [];
  const outside = Array.isArray(diagram.outside) ? diagram.outside : [];

  return (
    <svg
      viewBox="0 0 540 270"
      className="lrn-diagram-svg"
      role="img"
      aria-label={diagram.title || "Venn diagram"}
    >
      <rect
        x="18"
        y="16"
        width="504"
        height="238"
        rx="14"
        fill="#f8fafc"
        stroke="#94a3b8"
        strokeWidth="1.8"
        className="lrn-svg-box"
      />
      {diagram.universal && (
        <text x="34" y="38" fill="#475569" fontSize="11" fontWeight="700" className="lrn-svg-sub">
          {truncate(diagram.universal, 38)}
        </text>
      )}

      <circle cx="205" cy="142" r="88" fill="rgba(37, 99, 235, 0.14)" stroke="#2563eb" strokeWidth="2.2" />
      <circle cx="335" cy="142" r="88" fill="rgba(124, 58, 237, 0.14)" stroke="#7c3aed" strokeWidth="2.2" />

      <text x="155" y="48" textAnchor="middle" fill="#1d4ed8" fontSize="12" fontWeight="700">
        {truncate(left.label, 22)}
      </text>
      <text x="385" y="48" textAnchor="middle" fill="#6d28d9" fontSize="12" fontWeight="700">
        {truncate(right.label, 22)}
      </text>

      {(left.only || []).slice(0, 4).map((item, i) => (
        <text key={i} x="166" y={114 + i * 20} textAnchor="middle" fill="#1e293b" fontSize="10.5" className="lrn-svg-sub">
          {truncate(item, 16)}
        </text>
      ))}
      {both.slice(0, 4).map((item, i) => (
        <text key={i} x="270" y={118 + i * 20} textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="700" className="lrn-svg-label">
          {truncate(item, 14)}
        </text>
      ))}
      {(right.only || []).slice(0, 4).map((item, i) => (
        <text key={i} x="374" y={114 + i * 20} textAnchor="middle" fill="#1e293b" fontSize="10.5" className="lrn-svg-sub">
          {truncate(item, 16)}
        </text>
      ))}

      {outside.length > 0 && (
        <text x="498" y="238" textAnchor="end" fill="#64748b" fontSize="10" className="lrn-svg-sub">
          Outside: {truncate(outside.join(", "), 28)}
        </text>
      )}
    </svg>
  );
}

function PresetDiagram({ diagram }) {
  const preset = diagram.preset;
  const data = diagram.data || {};

  if (preset === "plant_animal_cell") {
    return (
      <svg viewBox="0 0 600 280" className="lrn-diagram-svg" role="img" aria-label={diagram.title || "Plant and Animal Cell"}>
        {/* Plant Cell */}
        <text x="150" y="24" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="700">Plant Cell</text>
        <rect x="44" y="38" width="212" height="196" rx="18" fill="#d1fae5" stroke="#059669" strokeWidth="4" />
        <rect x="54" y="48" width="192" height="176" rx="12" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.6" />
        {/* Large vacuole */}
        <ellipse cx="164" cy="140" rx="52" ry="42" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" />
        <text x="164" y="144" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="700">Large Vacuole</text>
        {/* Nucleus */}
        <circle cx="94" cy="92" r="24" fill="#ddd6fe" stroke="#7c3aed" strokeWidth="2" />
        <text x="94" y="96" textAnchor="middle" fill="#5b21b6" fontSize="9.5" fontWeight="700">Nucleus</text>
        {/* Chloroplasts */}
        <ellipse cx="90" cy="182" rx="20" ry="10" fill="#16a34a" />
        <ellipse cx="195" cy="74" rx="18" ry="9" fill="#16a34a" />
        <text x="90" y="205" textAnchor="middle" fill="#166534" fontSize="9.5" fontWeight="600">Chloroplasts</text>
        <text x="150" y="254" textAnchor="middle" fill="#475569" fontSize="10" className="lrn-svg-sub">
          Rigid Cellulose Wall + Vacuole + Chloroplasts
        </text>

        {/* Animal Cell */}
        <text x="450" y="24" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="700">Animal Cell</text>
        <ellipse cx="450" cy="136" rx="102" ry="86" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.6" />
        <circle cx="430" cy="126" r="26" fill="#ddd6fe" stroke="#7c3aed" strokeWidth="2" />
        <text x="430" y="130" textAnchor="middle" fill="#5b21b6" fontSize="10" fontWeight="700">Nucleus</text>
        {/* Mitochondria */}
        <ellipse cx="496" cy="96" rx="18" ry="9" fill="#f97316" />
        <ellipse cx="494" cy="176" rx="18" ry="9" fill="#f97316" />
        <text x="494" y="198" textAnchor="middle" fill="#9a3412" fontSize="9.5" fontWeight="600">Mitochondria</text>
        <text x="392" y="176" textAnchor="middle" fill="#1e40af" fontSize="9.5" fontWeight="600">Cytoplasm</text>
        <text x="450" y="254" textAnchor="middle" fill="#475569" fontSize="10" className="lrn-svg-sub">
          Flexible Plasma Membrane (No Cell Wall)
        </text>
      </svg>
    );
  }

  if (preset === "bohr_atom") {
    const symbol = data.symbol || "Na";
    const shells = Array.isArray(data.shells) && data.shells.length ? data.shells : [2, 8, 1];
    const cx = 260;
    const cy = 140;
    return (
      <svg viewBox="0 0 520 280" className="lrn-diagram-svg" role="img" aria-label={diagram.title || `Bohr model of ${symbol}`}>
        {shells.map((count, sIdx) => {
          const r = 46 + sIdx * 34;
          const electrons = Array.from({ length: count }, (_, eIdx) => {
            const angle = -Math.PI / 2 + (eIdx * 2 * Math.PI) / count;
            return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
          });
          return (
            <g key={sIdx}>
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="4 3" />
              {electrons.map((pt, ei) => (
                <circle key={ei} cx={pt.x} cy={pt.y} r="5.2" fill="#2563eb" stroke="#ffffff" strokeWidth="1.4" />
              ))}
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r="24" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.4" />
        <text x={cx} y={cy + 5} textAnchor="middle" fill="#991b1b" fontSize="14" fontWeight="800">
          {symbol}
        </text>
        <text x="435" y="122" textAnchor="middle" fill="#1e293b" fontSize="11.5" fontWeight="700" className="lrn-svg-label">
          Config: {shells.join(", ")}
        </text>
        <text x="435" y="142" textAnchor="middle" fill="#475569" fontSize="10" className="lrn-svg-sub">
          Valence e⁻: {shells[shells.length - 1]}
        </text>
        <text x="435" y="160" textAnchor="middle" fill="#475569" fontSize="10" className="lrn-svg-sub">
          Total e⁻: {shells.reduce((a, b) => a + b, 0)}
        </text>
      </svg>
    );
  }

  if (preset === "series_parallel_circuit") {
    return (
      <svg viewBox="0 0 600 260" className="lrn-diagram-svg" role="img" aria-label={diagram.title || "Series and Parallel Circuits"}>
        {/* Series */}
        <text x="150" y="24" textAnchor="middle" fill="#1d4ed8" fontSize="13" fontWeight="700">Series Circuit</text>
        <rect x="48" y="48" width="204" height="140" fill="none" stroke="#334155" strokeWidth="2.2" />
        <rect x="92" y="38" width="44" height="20" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
        <text x="114" y="52" textAnchor="middle" fill="#1e40af" fontSize="10" fontWeight="700">R₁</text>
        <rect x="166" y="38" width="44" height="20" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
        <text x="188" y="52" textAnchor="middle" fill="#1e40af" fontSize="10" fontWeight="700">R₂</text>
        <rect x="132" y="176" width="36" height="24" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <text x="150" y="192" textAnchor="middle" fill="#92400e" fontSize="10" fontWeight="700">V</text>
        <text x="150" y="224" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700" className="lrn-svg-label">
          R_T = R₁ + R₂ · Same I
        </text>
        <text x="150" y="242" textAnchor="middle" fill="#64748b" fontSize="9.5" className="lrn-svg-sub">
          V_T = V₁ + V₂
        </text>

        {/* Parallel */}
        <text x="450" y="24" textAnchor="middle" fill="#059669" fontSize="13" fontWeight="700">Parallel Circuit</text>
        <rect x="348" y="48" width="204" height="140" fill="none" stroke="#334155" strokeWidth="2.2" />
        <line x1="348" y1="112" x2="552" y2="112" stroke="#334155" strokeWidth="2.2" />
        <rect x="424" y="38" width="52" height="20" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
        <text x="450" y="52" textAnchor="middle" fill="#065f46" fontSize="10" fontWeight="700">R₁</text>
        <rect x="424" y="102" width="52" height="20" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
        <text x="450" y="116" textAnchor="middle" fill="#065f46" fontSize="10" fontWeight="700">R₂</text>
        <rect x="432" y="176" width="36" height="24" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <text x="450" y="192" textAnchor="middle" fill="#92400e" fontSize="10" fontWeight="700">V</text>
        <text x="450" y="224" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700" className="lrn-svg-label">
          1/R_T = 1/R₁ + 1/R₂ · Same V
        </text>
        <text x="450" y="242" textAnchor="middle" fill="#64748b" fontSize="9.5" className="lrn-svg-sub">
          I_T = I₁ + I₂
        </text>
      </svg>
    );
  }

  if (preset === "logic_gates") {
    const gates = [
      { name: "AND", expr: "Q = A · B", x: 30 },
      { name: "OR", expr: "Q = A + B", x: 175 },
      { name: "NOT", expr: "Q = Ā", x: 320 },
      { name: "XOR", expr: "Q = A ⊕ B", x: 465 },
    ];
    return (
      <svg viewBox="0 0 600 190" className="lrn-diagram-svg" role="img" aria-label={diagram.title || "Logic Gates"}>
        {gates.map((g, i) => {
          const color = PALETTE[i % PALETTE.length];
          return (
            <g key={g.name} transform={`translate(${g.x}, 24)`}>
              <rect x="0" y="0" width="115" height="140" rx="12" fill={color.fill} stroke={color.stroke} strokeWidth="1.8" className="lrn-svg-box" />
              <text x="57" y="24" textAnchor="middle" fill={color.text} fontSize="12" fontWeight="800">{g.name}</text>
              {g.name === "AND" && (
                <path d="M 32 48 L 56 48 A 22 22 0 0 1 56 92 L 32 92 Z" fill="#ffffff" stroke={color.stroke} strokeWidth="2.2" />
              )}
              {g.name === "OR" && (
                <path d="M 30 48 Q 42 70 30 92 L 54 92 Q 74 92 84 70 Q 74 48 54 48 Z" fill="#ffffff" stroke={color.stroke} strokeWidth="2.2" />
              )}
              {g.name === "NOT" && (
                <>
                  <polygon points="34,48 74,70 34,92" fill="#ffffff" stroke={color.stroke} strokeWidth="2.2" />
                  <circle cx="80" cy="70" r="5" fill="#ffffff" stroke={color.stroke} strokeWidth="2" />
                </>
              )}
              {g.name === "XOR" && (
                <>
                  <path d="M 24 48 Q 36 70 24 92" fill="none" stroke={color.stroke} strokeWidth="2.2" />
                  <path d="M 32 48 Q 44 70 32 92 L 56 92 Q 76 92 86 70 Q 76 48 56 48 Z" fill="#ffffff" stroke={color.stroke} strokeWidth="2.2" />
                </>
              )}
              <line x1="12" y1={g.name === "NOT" ? "70" : "58"} x2="32" y2={g.name === "NOT" ? "70" : "58"} stroke="#334155" strokeWidth="1.8" />
              {g.name !== "NOT" && <line x1="12" y1="82" x2="32" y2="82" stroke="#334155" strokeWidth="1.8" />}
              <line x1="84" y1="70" x2="104" y2="70" stroke="#334155" strokeWidth="1.8" />
              <text x="57" y="122" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700" className="lrn-svg-sub">{g.expr}</text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (preset === "plate_boundaries") {
    return (
      <svg viewBox="0 0 600 220" className="lrn-diagram-svg" role="img" aria-label={diagram.title || "Tectonic Plate Boundaries"}>
        {/* Divergent */}
        <g transform="translate(16, 18)">
          <rect width="178" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" className="lrn-svg-box" />
          <text x="89" y="24" textAnchor="middle" fill="#1d4ed8" fontSize="11.5" fontWeight="700">Divergent</text>
          <rect x="14" y="72" width="60" height="32" fill="#94a3b8" />
          <rect x="104" y="72" width="60" height="32" fill="#94a3b8" />
          <polygon points="89,64 74,116 104,116" fill="#ef4444" />
          <text x="44" y="64" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">←</text>
          <text x="134" y="64" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">→</text>
          <text x="89" y="144" textAnchor="middle" fill="#475569" fontSize="9.5" className="lrn-svg-sub">Mid-Ocean Ridge</text>
          <text x="89" y="160" textAnchor="middle" fill="#475569" fontSize="9.5" className="lrn-svg-sub">&amp; Rift Valleys</text>
        </g>

        {/* Convergent */}
        <g transform="translate(211, 18)">
          <rect width="178" height="184" rx="12" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.8" className="lrn-svg-box" />
          <text x="89" y="24" textAnchor="middle" fill="#991b1b" fontSize="11.5" fontWeight="700">Convergent</text>
          <polygon points="14,74 88,74 114,122 84,122 68,94 14,94" fill="#64748b" />
          <rect x="86" y="68" width="78" height="34" fill="#94a3b8" />
          <polygon points="124,42 108,68 140,68" fill="#ea580c" />
          <text x="44" y="62" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">→</text>
          <text x="148" y="62" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">←</text>
          <text x="89" y="144" textAnchor="middle" fill="#475569" fontSize="9.5" className="lrn-svg-sub">Subduction Trench</text>
          <text x="89" y="160" textAnchor="middle" fill="#475569" fontSize="9.5" className="lrn-svg-sub">&amp; Fold Mountains</text>
        </g>

        {/* Transform */}
        <g transform="translate(406, 18)">
          <rect width="178" height="184" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" className="lrn-svg-box" />
          <text x="89" y="24" textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="700">Transform</text>
          <rect x="18" y="56" width="142" height="28" fill="#94a3b8" />
          <rect x="18" y="88" width="142" height="28" fill="#64748b" />
          <line x1="18" y1="86" x2="160" y2="86" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="4 3" />
          <text x="89" y="75" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">→</text>
          <text x="89" y="107" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">←</text>
          <text x="89" y="144" textAnchor="middle" fill="#475569" fontSize="9.5" className="lrn-svg-sub">Lateral Sliding</text>
          <text x="89" y="160" textAnchor="middle" fill="#475569" fontSize="9.5" className="lrn-svg-sub">&amp; Shallow Quakes</text>
        </g>
      </svg>
    );
  }

  if (preset === "t_account") {
    const account = data.account || "Bank Account";
    const debit = Array.isArray(data.debit) ? data.debit : [["Capital", "500,000"]];
    const credit = Array.isArray(data.credit) ? data.credit : [["Rent", "80,000"]];
    const rows = Math.max(debit.length, credit.length, 2);
    const svgH = 98 + rows * 28;

    return (
      <svg viewBox={`0 0 560 ${svgH}`} className="lrn-diagram-svg" role="img" aria-label={diagram.title || `${account} T-Account`}>
        <rect x="16" y="12" width="528" height={svgH - 24} rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" className="lrn-svg-box" />
        <text x="42" y="38" fill="#1d4ed8" fontSize="11.5" fontWeight="800">Dr</text>
        <text x="280" y="38" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800" className="lrn-svg-label">
          {account} (FCFA)
        </text>
        <text x="518" y="38" textAnchor="end" fill="#dc2626" fontSize="11.5" fontWeight="800">Cr</text>

        <line x1="28" y1="50" x2="532" y2="50" stroke="#1e293b" strokeWidth="2.4" className="lrn-svg-axis" />
        <line x1="280" y1="50" x2="280" y2={svgH - 26} stroke="#1e293b" strokeWidth="2.4" className="lrn-svg-axis" />

        {debit.map(([label, amt], i) => (
          <g key={`dr-${i}`}>
            <text x="42" y={76 + i * 28} fill="#334155" fontSize="11" className="lrn-svg-sub">{truncate(label, 22)}</text>
            <text x="266" y={76 + i * 28} textAnchor="end" fill="#0f172a" fontSize="11" fontWeight="700" className="lrn-svg-label">{amt}</text>
          </g>
        ))}

        {credit.map(([label, amt], i) => (
          <g key={`cr-${i}`}>
            <text x="294" y={76 + i * 28} fill="#334155" fontSize="11" className="lrn-svg-sub">{truncate(label, 22)}</text>
            <text x="518" y={76 + i * 28} textAnchor="end" fill="#0f172a" fontSize="11" fontWeight="700" className="lrn-svg-label">{amt}</text>
          </g>
        ))}
      </svg>
    );
  }

  return null;
}

export default function TopicDiagram({ diagram }) {
  if (!diagram || typeof diagram !== "object" || !diagram.type) return null;

  let body = null;
  switch (diagram.type) {
    case "flow":
      body = <FlowDiagram diagram={diagram} />;
      break;
    case "cycle":
      body = <CycleDiagram diagram={diagram} />;
      break;
    case "hierarchy":
      body = <HierarchyDiagram diagram={diagram} />;
      break;
    case "graph":
      body = <GraphDiagram diagram={diagram} />;
      break;
    case "venn":
      body = <VennDiagram diagram={diagram} />;
      break;
    case "preset":
      body = <PresetDiagram diagram={diagram} />;
      break;
    default:
      return null;
  }

  if (!body) return null;

  return (
    <figure className="lrn-diagram-card">
      {diagram.title && <h3 className="lrn-diagram-title">{diagram.title}</h3>}
      <div className="lrn-diagram-canvas">{body}</div>
      {diagram.caption && <figcaption className="lrn-diagram-caption">{diagram.caption}</figcaption>}
    </figure>
  );
}

