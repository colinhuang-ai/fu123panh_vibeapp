import React, { useMemo } from 'react';
import { useLedger } from '../../context/LedgerContext';
import { short, vnd, todayStr, addDays, hhmm, pad, parseYmd } from '../../utils/format';
import { LIFE } from '../../data/constants';
import { BarChart } from './BarChart';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import { DateRange } from '../../types';

export const HomeOps: React.FC = () => {
  const {
    state,
    range,
    setRange,
    agg,
    posBusy,
    syncPos,
    projStats,
    activeProject,
    setActiveTab,
    setLedgerFilter
  } = useLedger();

  const t = todayStr();

  const rangeDates = useMemo((): [string, string] => {
    if (range === 'today') return [t, t];
    return [addDays(t, range === '7' ? -6 : -29), t];
  }, [range, t]);

  const a = useMemo(() => agg(rangeDates[0], rangeDates[1]), [agg, rangeDates]);

  let inc = 0;
  let exp = 0;
  Object.keys(a).forEach(k => {
    inc += a[k].income;
    exp += a[k].opex;
  });
  const profit = inc - exp;

  const posToday = state.pos[t]
    ? Object.keys(state.pos[t]).reduce((x, k) => x + state.pos[t][k].gross, 0)
    : 0;

  const chartSeries = useMemo(() => {
    const ser: { l: string; a: number; b: number }[] = [];
    for (let i = 13; i >= 0; i--) {
      const d = addDays(t, -i);
      const r = agg(d, d);
      let x = 0;
      let y = 0;
      Object.keys(r).forEach(k => {
        x += r[k].income;
        y += r[k].opex;
      });
      const parsed = parseYmd(d);
      ser.push({
        l: `${pad(parsed.getDate())}/${pad(parsed.getMonth() + 1)}`,
        a: x,
        b: y
      });
    }
    return ser;
  }, [agg, t]);

  const order: Record<string, number> = { operating: 0, building: 1, planning: 2 };
  const sortedProperties = useMemo(() => {
    return state.properties.slice().sort((x, y) => {
      const ord = order[x.lifecycle] - order[y.lifecycle];
      if (ord !== 0) return ord;
      const profitY = a[y.id] ? a[y.id].income - a[y.id].opex : 0;
      const profitX = a[x.id] ? a[x.id].income - a[x.id].opex : 0;
      return profitY - profitX;
    });
  }, [state.properties, a]);

  const handlePropClick = (propId: string) => {
    setLedgerFilter(prev => ({
      ...prev,
      prop: propId,
      type: 'all',
      range: '30'
    }));
    setActiveTab('ledger');
  };

  return (
    <>
      <div className="seg" style={{ margin: '10px 0 0' }}>
        {(
          [
            ['today', 'Hôm nay'],
            ['7', '7 ngày'],
            ['30', '30 ngày']
          ] as [DateRange, string][]
        ).map(([r, label]) => (
          <button
            key={r}
            className={range === r ? 'on' : ''}
            onClick={() => setRange(r)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="kpis">
        <div className="kpi">
          <div className="l">Thu</div>
          <div className="v num in">{short(inc)}</div>
        </div>
        <div className="kpi">
          <div className="l">Chi vận hành</div>
          <div className="v num out">{short(exp)}</div>
        </div>
        <div className="kpi">
          <div className="l">Lãi</div>
          <div className={`v num ${profit >= 0 ? 'in' : 'out'}`}>{short(profit)}</div>
        </div>
      </div>

      <div className="panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: 0 }}>Doanh thu POS hôm nay</h3>
            <div className="xs muted">
              {state.posMeta.err ? 'Chưa cập nhật, số cũ lúc ' : 'Cập nhật lúc '}
              {hhmm(state.posMeta.lastOk)}
            </div>
          </div>
          <div className="amt num in" style={{ fontSize: 18 }}>
            {vnd(posToday)}
          </div>
          <button
            className="btn sm"
            onClick={syncPos}
            disabled={posBusy}
            aria-label="Cập nhật POS"
          >
            {posBusy ? <span className="spin"></span> : <RefreshCw size={18} />}
          </button>
        </div>
        {state.posMeta.err ? (
          <div className="banner err" style={{ margin: '10px 0 0' }}>
            <AlertTriangle size={18} />
            <div>POS không phản hồi. Đang giữ số cũ, thử cập nhật lại sau.</div>
          </div>
        ) : null}
      </div>

      <div className="panel">
        <h3>14 ngày gần nhất</h3>
        <BarChart series={chartSeries} label="Thu và chi vận hành 14 ngày" />
        <div className="xs muted" style={{ marginTop: 6 }}>
          <span className="in">■</span> Thu <span className="out" style={{ marginLeft: 10 }}>■</span> Chi vận hành
        </div>
      </div>

      <div className="sect">Từng homestay</div>
      <div className="panel" style={{ padding: '2px 14px' }}>
        {sortedProperties.map(p => {
          const r = a[p.id] || { income: 0, opex: 0, capex: 0 };
          const pr = activeProject(p.id);
          const st = pr ? projStats(pr) : null;
          const net = r.income - r.opex;

          return (
            <button
              key={p.id}
              className="row"
              onClick={() => handlePropClick(p.id)}
            >
              <span className={`dot ${p.lifecycle}`}></span>
              <div className="grow">
                <div className="t">{p.shared ? p.name : `${p.code} ${p.name}`}</div>
                <div className="s">
                  {LIFE[p.lifecycle]}
                  {st ? `, vốn đầu tư ${Math.round(st.pct * 100)}% ngân sách` : ''}
                </div>
              </div>
              {p.lifecycle === 'operating' ? (
                <div style={{ textAlign: 'right' }}>
                  <div className={`amt num ${net >= 0 ? 'in' : 'out'}`}>{short(net)}</div>
                  <div className="xs muted num">
                    thu {short(r.income)} / chi {short(r.opex)}
                  </div>
                </div>
              ) : r.opex ? (
                <div className="amt num out">{short(r.opex)}</div>
              ) : null}
            </button>
          );
        })}
      </div>
    </>
  );
};
