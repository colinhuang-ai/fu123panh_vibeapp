import React, { useMemo } from 'react';
import { useLedger } from '../../context/LedgerContext';
import { vnd, short, clamp, dateLabel } from '../../utils/format';
import { PROJ_TYPE } from '../../data/constants';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { WorkPackage } from '../../types';

export const ProjectOverlay: React.FC<{ id: string }> = ({ id }) => {
  const {
    state,
    projStats,
    spentMap,
    wpsOf,
    propName,
    catName,
    capexLines,
    closeOverlay,
    openOverlay,
    openWp,
    toggleWp,
    startDraft
  } = useLedger();

  const pr = state.projects.find(p => p.id === id);
  if (!pr) return null;

  const s = projStats(pr);
  const ws = wpsOf(pr.id);

  const groups = useMemo(() => {
    const grps: { n: string; w: WorkPackage[] }[] = [];
    ws.forEach(w => {
      let g = grps.find(x => x.n === w.group);
      if (!g) {
        g = { n: w.group, w: [] };
        grps.push(g);
      }
      g.w.push(w);
    });
    return grps;
  }, [ws]);

  return (
    <div className="ov">
      <div className="ovhead">
        <button className="iconbtn" onClick={closeOverlay} aria-label="Quay lại">
          <ChevronLeft size={22} />
        </button>
        <h2>{pr.name}</h2>
      </div>

      <div className="scroll">
        <div className="muted sm" style={{ margin: '0 2px 8px' }}>
          {propName(pr.propertyId)}, {PROJ_TYPE[pr.type]}
        </div>

        <div className="panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="muted sm">Đã chi</span>
            <b className="num" style={{ fontSize: 22 }}>
              {vnd(s.spent)}
            </b>
          </div>
          <div
            className={`bar ${s.pct > 1 ? 'err' : s.pct >= 0.9 ? 'warn' : ''}`}
            style={{ margin: '8px 0' }}
          >
            <i style={{ width: `${clamp(s.pct * 100, 0, 100)}%` }}></i>
          </div>
          <div
            style={{ display: 'flex', justifyContent: 'space-between' }}
            className="sm num"
          >
            <span>Ngân sách {vnd(s.budget)}</span>
            <b className={s.left < 0 ? 'out' : 'in'}>
              {s.left < 0 ? 'Vượt ' : 'Còn '}
              {vnd(Math.abs(s.left))}
            </b>
          </div>
        </div>

        {groups.map(g => (
          <div key={g.n}>
            <div className="sect">{g.n}</div>
            <div className="panel" style={{ padding: '2px 14px' }}>
              {g.w.map(w => {
                const sp = spentMap[w.id] || 0;
                const x = sp / w.budget;
                const isOpen = Boolean(openWp[w.id]);

                const txs = isOpen
                  ? state.tx
                      .filter(
                        t =>
                          t.status === 'confirmed' &&
                          t.type === 'expense' &&
                          t.costType === 'capex' &&
                          capexLines(t).some(l => l.wpId === w.id)
                      )
                      .sort((a, b) => b.date.localeCompare(a.date))
                  : [];

                return (
                  <div
                    key={w.id}
                    className="row"
                    style={{ flexDirection: 'column', alignItems: 'stretch', gap: 6 }}
                  >
                    <button
                      style={{
                        display: 'flex',
                        gap: 10,
                        alignItems: 'center',
                        textAlign: 'left',
                        width: '100%'
                      }}
                      onClick={() => toggleWp(w.id)}
                      aria-expanded={isOpen}
                    >
                      <div className="grow">
                        <div className="t" style={{ whiteSpace: 'normal' }}>
                          {w.name}
                        </div>
                        <div className="xs muted num">
                          {short(sp)} / {short(w.budget)}
                        </div>
                      </div>
                      {x > 1 ? (
                        <span className="tag err">Vượt {Math.round(x * 100)}%</span>
                      ) : x >= 0.9 ? (
                        <span className="tag warn">{Math.round(x * 100)}%</span>
                      ) : (
                        <b className="num">{Math.round(x * 100)}%</b>
                      )}
                      <span
                        style={{
                          transform: `rotate(${isOpen ? 90 : 0}deg)`,
                          display: 'inline-flex',
                          transition: 'transform 0.15s'
                        }}
                      >
                        <ChevronRight size={18} />
                      </span>
                    </button>

                    <div className={`bar ${x > 1 ? 'err' : x >= 0.9 ? 'warn' : ''}`}>
                      <i style={{ width: `${clamp(x * 100, 0, 100)}%` }}></i>
                    </div>

                    {isOpen ? (
                      <div>
                        {txs.length ? (
                          txs.map(t => {
                            const l = capexLines(t).find(line => line.wpId === w.id);
                            return (
                              <button
                                key={t.id}
                                className="row"
                                style={{ padding: '8px 0' }}
                                onClick={() => openOverlay({ k: 'detail', id: t.id })}
                              >
                                <div className="grow">
                                  <div className="t" style={{ fontWeight: 500 }}>
                                    {t.note || catName(t)}
                                  </div>
                                  <div className="s">
                                    {dateLabel(t.date)}
                                    {t.allocations && t.allocations.length ? ', phần chia' : ''}
                                  </div>
                                </div>
                                <div className="amt num out">
                                  {short(l ? l.amount : t.amount)}
                                </div>
                              </button>
                            );
                          })
                        ) : (
                          <div className="muted sm" style={{ padding: '6px 0' }}>
                            Chưa có khoản chi nào.
                          </div>
                        )}

                        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                          <button
                            className="btn sm"
                            onClick={() => {
                              startDraft({
                                source: 'manual',
                                costType: 'capex',
                                propertyId: pr.propertyId,
                                wpId: w.id,
                                fresh: true
                              });
                            }}
                          >
                            <Plus size={16} /> Chi mới
                          </button>
                          <button
                            className="btn sm"
                            onClick={() => openOverlay({ k: 'budget', id: w.id })}
                          >
                            Sửa ngân sách
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
