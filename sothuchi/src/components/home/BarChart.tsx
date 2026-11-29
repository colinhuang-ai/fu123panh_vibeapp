import React from 'react';

interface ChartItem {
  l: string;
  a: number;
  b?: number;
}

interface BarChartProps {
  series: ChartItem[];
  single?: boolean;
  label: string;
}

export const BarChart: React.FC<BarChartProps> = ({ series, single = false, label }) => {
  const W = 320;
  const H = 110;
  const n = series.length;
  if (n === 0) return null;
  const gw = W / n;
  const mx = Math.max(1, ...series.map(s => Math.max(s.a || 0, s.b || 0)));

  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H + 16}`} role="img" aria-label={label}>
      {series.map((s, i) => {
        const x = i * gw;
        const two = s.b != null;
        const bw = two ? gw * 0.36 : gw * 0.62;
        const ha = Math.round(((s.a || 0) / mx) * H);
        const hb = two ? Math.round(((s.b || 0) / mx) * H) : 0;
        const showLabel = i === 0 || i === n - 1 || i % Math.ceil(n / 4) === 0;

        return (
          <React.Fragment key={i}>
            <rect
              className={single ? 'cp' : 'ci'}
              x={(x + (two ? gw * 0.12 : gw * 0.19)).toFixed(1)}
              y={(H - ha).toString()}
              width={bw.toFixed(1)}
              height={ha.toString()}
              rx="2"
            />
            {two ? (
              <rect
                className="co"
                x={(x + gw * 0.12 + bw + 1).toFixed(1)}
                y={(H - hb).toString()}
                width={bw.toFixed(1)}
                height={hb.toString()}
                rx="2"
              />
            ) : null}
            {showLabel ? (
              <text x={(x + gw / 2).toFixed(1)} y={(H + 12).toString()} textAnchor="middle">
                {s.l}
              </text>
            ) : null}
          </React.Fragment>
        );
      })}
    </svg>
  );
};
