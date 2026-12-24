import React from "react";
import { mapLines, mapRange, mapStops } from "./data";

const OFF_PAGE = 2000;

// Each layout turns (time, row) into a point. Rows: branch 0, study 1, work 2.
const ROW = { branch: 0, study: 1, work: 2 };

const LAYOUTS = {
  wide: {
    width: 1200,
    height: 320,
    radius: 14,
    along: (t) =>
      ((t - mapRange.start) / (mapRange.end - mapRange.start)) * 1200,
    before: -OFF_PAGE,
    after: 1200 + OFF_PAGE,
    point: (a, line) => [a, 70 + ROW[line] * 85],
  },
  // Phones: the latest year is at the top, and lines run down the page.
  tall: {
    width: 340,
    height: 780,
    radius: 10,
    along: (t) =>
      ((mapRange.end - t) / (mapRange.end - mapRange.start)) * 760 + 10,
    before: 780,
    after: 0,
    point: (a, line) => [84 - ROW[line] * 32 + 10, a],
  },
};

const roundedPath = (points, radius) => {
  let d = `M${points[0]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const corner = points[i];
    const toward = ([x, y]) => {
      const dx = x - corner[0];
      const dy = y - corner[1];
      const length = Math.hypot(dx, dy);
      const r = Math.min(radius, length / 2);
      return [corner[0] + (dx / length) * r, corner[1] + (dy / length) * r];
    };
    d += `L${toward(points[i - 1])}Q${corner} ${toward(points[i + 1])}`;
  }
  return `${d}L${points[points.length - 1]}`;
};

const linePath = ({ line, from, to, ends }, layout) => {
  const start = from === null ? layout.before : layout.along(from);
  const end = to === null ? layout.after : layout.along(to);
  const points = [layout.point(start, line), layout.point(end, line)];
  // Branches leave the study line, and rejoin it unless they end on their own.
  if (line === "branch") {
    points.unshift(layout.point(start, "study"));
    if (to !== null && !ends) points.push(layout.point(end, "study"));
  }
  return roundedPath(points, layout.radius);
};

const Map = ({ name }) => {
  const layout = LAYOUTS[name];
  const wide = name === "wide";
  const years = [];
  for (let y = mapRange.start; y <= mapRange.end; y++) years.push(y);

  return (
    <svg
      className={`map map-${name}`}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="group"
      aria-label="Career map. Each stop links to the role described below."
    >
      <g className="map-years" aria-hidden="true">
        {years.map((year) => {
          const a = layout.along(year);
          return wide ? (
            <g key={year}>
              <line x1={a} x2={a} y1="30" y2="290" />
              <text x={a + 6} y="312">
                {year}
              </text>
            </g>
          ) : (
            <g key={year}>
              <line x1="0" x2="340" y1={a} y2={a} />
              <text x="340" y={a - 5} textAnchor="end">
                {year}
              </text>
            </g>
          );
        })}
      </g>
      {mapLines.map((l, i) => (
        <path
          key={i}
          className={`map-line ${l.line}`}
          d={linePath(l, layout)}
          pathLength="1"
        />
      ))}
      {mapStops.map((stop) => {
        const [x, y] = layout.point(layout.along(stop.at), stop.line);
        const anchor = wide ? stop.anchor || "start" : "start";
        // On the wide map a branch stop sits on the corner's straight side.
        const cx = wide && stop.line === "branch" ? x + layout.radius : x;
        const cy = !wide && stop.line === "branch" ? y - layout.radius : y;
        const labelX = wide ? (anchor === "end" ? cx + 10 : cx - 10) : 122;
        const labelY = wide
          ? stop.line === "work" && !stop.above
            ? cy + 34
            : cy - 20
          : cy + 5;
        return (
          <a
            key={stop.id}
            href={`#${stop.role || stop.id}`}
            className="map-stop"
          >
            {!wide && (
              <line className="map-leader" x1={cx} x2="116" y1={cy} y2={cy} />
            )}
            <circle className={stop.line} cx={cx} cy={cy} r={wide ? 10 : 8} />
            <text x={labelX} y={labelY} textAnchor={anchor}>
              {stop.label}
            </text>
          </a>
        );
      })}
    </svg>
  );
};

const CareerMap = () => (
  <div className="career-map">
    <Map name="wide" />
    <Map name="tall" />
    <ul className="map-key">
      <li>
        <span className="swatch branch" />
        Research and ventures
      </li>
      <li>
        <span className="swatch study" />
        Study
      </li>
      <li>
        <span className="swatch work" />
        Work
      </li>
    </ul>
  </div>
);

export default CareerMap;
