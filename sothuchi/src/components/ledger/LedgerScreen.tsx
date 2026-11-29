import React, { useMemo } from 'react';
import { useLedger } from '../../context/LedgerContext';
import { norm, todayStr, addDays, dateLabel, short } from '../../utils/format';
import { Mic, Receipt, Pen, RefreshCw } from 'lucide-react';
import { LedgerFilterType, LedgerRange, Transaction } from '../../types';

interface LedgerRowItem {
  kind: 'tx' | 'pos';
  t: Transaction;
}

export const LedgerScreen: React.FC = () => {
  const {
    state,
    ledgerFilter,
    setLedgerFilter,
    propName,
    catName,
    openOverlay
  } = useLedger();

  const srcIcon = (s: string) => {
    switch (s) {
      case 'voice':
        return <Mic size={18} />;
      case 'receipt':
        return <Receipt size={18} />;
      case 'manual':
        return <Pen size={18} />;
      case 'pos':
        return <RefreshCw size={18} />;
      default:
        return <Pen size={18} />;
    }
  };

  const rows = useMemo(() => {
    const f = ledgerFilter;
    const t = todayStr();
    const from =
      f.range === 'all'
        ? '0000-00-00'
        : f.range === 'today'
        ? t
        : addDays(t, -(+f.range - 1));
    const q = norm(f.q);

    let list: LedgerRowItem[] = state.tx
      .filter(x => x.date >= from && x.date <= t)
      .map(x => ({ kind: 'tx', t: x }));

    if (f.type === 'all' || f.type === 'income') {
      Object.keys(state.pos).forEach(d => {
        if (d < from || d > t) return;
        Object.keys(state.pos[d]).forEach(id => {
          list.push({
            kind: 'pos',
            t: {
              id: `pos-${d}-${id}`,
              date: d,
              propertyId: id,
              amount: state.pos[d][id].gross,
              type: 'income',
              costType: 'opex',
              categoryId: null,
              projectId: null,
              wpId: null,
              contractorId: null,
              source: 'pos',
              note: 'Doanh thu POS',
              status: 'confirmed',
              confidence: 1,
              receiptId: null,
              voiceText: '',
              allocations: null,
              createdAt: 0
            }
          });
        });
      });
    }

    list = list.filter(r => {
      const x = r.t;
      if (
        f.prop &&
        !(
          x.propertyId === f.prop ||
          (x.allocations || []).some(a => a.propertyId === f.prop)
        )
      ) {
        return false;
      }
      if (f.type === 'income' && x.type !== 'income') return false;
      if (f.type === 'opex' && !(x.type === 'expense' && x.costType === 'opex')) return false;
      if (f.type === 'capex' && !(x.type === 'expense' && x.costType === 'capex')) return false;
      if (
        q &&
        norm([x.note, catName(x), propName(x.propertyId), x.voiceText].join(' ')).indexOf(q) < 0
      ) {
        return false;
      }
      return true;
    });

    list.sort((a, b) => b.t.date.localeCompare(a.t.date) || (b.t.createdAt || 0) - (a.t.createdAt || 0));
    return list;
  }, [ledgerFilter, state.tx, state.pos, catName, propName]);

  const grouped = useMemo(() => {
    const map = new Map<string, LedgerRowItem[]>();
    for (const r of rows.slice(0, 150)) {
      const d = r.t.date;
      if (!map.has(d)) map.set(d, []);
      map.get(d)!.push(r);
    }
    return Array.from(map.entries());
  }, [rows]);

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, margin: '8px 0' }}>
        <select
          value={ledgerFilter.prop}
          onChange={e => setLedgerFilter(prev => ({ ...prev, prop: e.target.value }))}
          aria-label="Homestay"
        >
          <option value="">Tất cả homestay</option>
          {state.properties.map(p => (
            <option key={p.id} value={p.id}>
              {p.shared ? p.name : `${p.code} ${p.name}`}
            </option>
          ))}
        </select>

        <select
          value={ledgerFilter.range}
          onChange={e => setLedgerFilter(prev => ({ ...prev, range: e.target.value as LedgerRange }))}
          aria-label="Khoảng thời gian"
        >
          <option value="today">Hôm nay</option>
          <option value="7">7 ngày</option>
          <option value="30">30 ngày</option>
          <option value="all">Tất cả</option>
        </select>
      </div>

      <div className="seg">
        {(
          [
            ['all', 'Tất cả'],
            ['income', 'Thu'],
            ['opex', 'Chi vận hành'],
            ['capex', 'Đầu tư']
          ] as [LedgerFilterType, string][]
        ).map(([t, label]) => (
          <button
            key={t}
            className={ledgerFilter.type === t ? 'on' : ''}
            onClick={() => setLedgerFilter(prev => ({ ...prev, type: t }))}
          >
            {label}
          </button>
        ))}
      </div>

      <input
        type="search"
        placeholder="Tìm theo ghi chú, hạng mục"
        value={ledgerFilter.q}
        onChange={e => setLedgerFilter(prev => ({ ...prev, q: e.target.value }))}
        style={{ marginTop: 8 }}
        aria-label="Tìm giao dịch"
      />

      <div id="ledgerList" style={{ marginTop: 10 }}>
        {!rows.length ? (
          <div className="empty">
            <b>Không có giao dịch phù hợp</b>
            Thử đổi bộ lọc hoặc khoảng thời gian.
          </div>
        ) : (
          <>
            {grouped.map(([date, dayItems]) => {
              const dayConfirmed = dayItems.filter(y => y.t.status === 'confirmed');
              const sum = dayConfirmed.reduce(
                (a, y) => a + (y.t.type === 'income' ? y.t.amount : -y.t.amount),
                0
              );

              return (
                <div key={date}>
                  <div className="dayhead">
                    <span>{dateLabel(date)}</span>
                    <span className="num">
                      {sum >= 0 ? '+' : ''}
                      {short(sum)}
                    </span>
                  </div>
                  <div className="panel" style={{ padding: '2px 14px', marginBottom: 0 }}>
                    {dayItems.map(r => {
                      const x = r.t;
                      const inc = x.type === 'income';

                      return (
                        <button
                          key={x.id}
                          className="row"
                          onClick={() => {
                            if (r.kind === 'tx') {
                              openOverlay({ k: 'detail', id: x.id });
                            }
                          }}
                        >
                          <div className="src">{srcIcon(x.source)}</div>
                          <div className="grow">
                            <div className="t">
                              {r.kind === 'pos' ? 'Doanh thu POS' : x.note || catName(x)}
                            </div>
                            <div className="s">
                              {propName(x.propertyId)}
                              {r.kind === 'tx' ? `, ${catName(x)}` : ''}
                            </div>
                            <div style={{ marginTop: 3 }}>
                              {r.kind === 'tx' ? (
                                <span
                                  className={`tag ${
                                    x.costType === 'capex' && !inc ? 'info' : ''
                                  }`}
                                >
                                  {inc ? 'Thu' : x.costType === 'capex' ? 'Đầu tư' : 'Vận hành'}
                                </span>
                              ) : (
                                <span className="tag ok">POS</span>
                              )}
                              {x.status === 'draft' ? (
                                <span className="tag warn">Nháp</span>
                              ) : null}
                              {(x.allocations || []).length ? (
                                <span className="tag">Chia {x.allocations!.length}</span>
                              ) : null}
                              {(x.flags || []).some(f => f.type === 'over_budget') ? (
                                <span className="tag err">Vượt NS</span>
                              ) : null}
                            </div>
                          </div>
                          <div className={`amt num ${inc ? 'in' : 'out'}`}>
                            {inc ? '+' : '−'}
                            {short(x.amount)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            {rows.length > 150 ? (
              <div className="empty xs">
                Đã hiện 150 dòng đầu. Thu hẹp bộ lọc để xem thêm.
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
};
