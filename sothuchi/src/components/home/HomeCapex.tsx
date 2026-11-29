import React, { useMemo } from 'react';
import { useLedger } from '../../context/LedgerContext';
import { short, todayStr, addDays, pad, parseYmd, clamp } from '../../utils/format';
import { BarChart } from './BarChart';

export const HomeCapex: React.FC = () => {
  const { state, projStats, spentMap, openOverlay, propName } = useLedger();

  const prs = useMemo(() => state.projects.filter(p => p.status === 'active'), [state.projects]);

  let B = 0;
  let Sp = 0;
  prs.forEach(p => {
    const s = projStats(p);
    B += s.budget;
    Sp += s.spent;
  });

  const pct = B ? Sp / B : 0;
  const t = todayStr();

  const chartSeries = useMemo(() => {
    const ser: { l: string; a: number }[] = [];
    for (let i = 7; i >= 0; i--) {
      const to = addDays(t, -i * 7);
      const from = addDays(to, -6);
      let x = 0;
      state.tx.forEach(tx => {
        if (
          tx.status === 'confirmed' &&
          tx.type === 'expense' &&
          tx.costType === 'capex' &&
          tx.date >= from &&
          tx.date <= to
        ) {
          x += tx.amount;
        }
      });
      const parsed = parseYmd(to);
      ser.push({
        l: `${pad(parsed.getDate())}/${pad(parsed.getMonth() + 1)}`,
        a: x
      });
    }
    return ser;
  }, [t, state.tx]);

  const attentionItems = useMemo(() => {
    const att: { w: (typeof state.wps)[0]; pr: (typeof state.projects)[0]; x: number }[] = [];
    state.wps.forEach(w => {
      const pr = state.projects.find(p => p.id === w.projectId);
      if (!pr || pr.status !== 'active') return;
      const x = (spentMap[w.id] || 0) / w.budget;
      if (x >= 0.9) att.push({ w, pr, x });
    });
    att.sort((a, b) => b.x - a.x);
    return att;
  }, [state.wps, state.projects, spentMap]);

  return (
    <>
      <div className="kpis" style={{ marginTop: 14 }}>
        <div className="kpi">
          <div className="l">Ngân sách</div>
          <div className="v num">{short(B)}</div>
        </div>
        <div className="kpi">
          <div className="l">Đã chi</div>
          <div className="v num out">{short(Sp)}</div>
        </div>
        <div className="kpi">
          <div className="l">Còn lại</div>
          <div className="v num in">{short(B - Sp)}</div>
        </div>
      </div>

      <div className="panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <h3 style={{ margin: 0 }}>Toàn bộ dự án</h3>
          <b className="num">{Math.round(pct * 100)}%</b>
        </div>
        <div className="bar">
          <i style={{ width: `${clamp(pct * 100, 0, 100)}%` }}></i>
        </div>
      </div>

      <div className="panel">
        <h3>Chi xây dựng theo tuần (8 tuần)</h3>
        <BarChart series={chartSeries} single={true} label="Chi đầu tư xây dựng theo tuần" />
      </div>

      <div className="sect">Cần chú ý (từ 90% ngân sách)</div>
      {!attentionItems.length ? (
        <div className="empty">
          <b>Chưa có hạng mục nào gần hết ngân sách</b>
          Cảnh báo sẽ hiện ở đây khi một hạng mục đạt 90%.
        </div>
      ) : (
        <div className="panel" style={{ padding: '2px 14px' }}>
          {attentionItems.slice(0, 6).map(a => (
            <button
              key={a.w.id}
              className="row"
              onClick={() => openOverlay({ k: 'project', id: a.pr.id })}
            >
              <div className="grow">
                <div className="t">{a.w.name}</div>
                <div className="s">{propName(a.pr.propertyId)}</div>
              </div>
              <span className={`tag ${a.x > 1 ? 'err' : 'warn'}`}>
                {Math.round(a.x * 100)}%
              </span>
            </button>
          ))}
        </div>
      )}
    </>
  );
};
