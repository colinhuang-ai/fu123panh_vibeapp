import React, { useMemo } from 'react';
import { useLedger } from '../../context/LedgerContext';
import { vnd, vnWords, nf, dateLabel } from '../../utils/format';
import { CATS, CONTRACTORS, WP_CONTRACTOR } from '../../data/constants';
import { ChevronLeft, AlertTriangle, Receipt, Trash2 } from 'lucide-react';

export const EditorOverlay: React.FC = () => {
  const {
    state,
    images,
    editorDraft: d,
    setEditorDraft,
    closeOverlay,
    saveDraft,
    validate,
    warnings,
    findDup,
    activeProject,
    wpsOf,
    propName,
    catName,
    setProperty,
    setCostType,
    openOverlay,
    mergeDuplicate
  } = useLedger();

  if (!d) return null;

  const isEdit = Boolean(d.id && state.tx.some(t => t.id === d.id));
  const wasConfirmed = isEdit && state.tx.find(t => t.id === d.id)?.status === 'confirmed';

  const errs = validate(d);
  const warns = warnings(d);
  const dup = findDup(d);

  const capexProps = useMemo(() => {
    return state.properties.filter(p => activeProject(p.id));
  }, [state.properties, activeProject]);

  const pool = d.type === 'expense' && d.costType === 'capex' ? capexProps : state.properties;

  const srcLabel = (s: string) => {
    switch (s) {
      case 'voice':
        return 'Giọng nói';
      case 'receipt':
        return 'Ảnh hóa đơn';
      case 'manual':
        return 'Nhập tay';
      case 'pos':
        return 'POS';
      default:
        return s;
    }
  };

  const handleAmountChange = (valStr: string) => {
    const v = parseInt(valStr.replace(/\D/g, '') || '0', 10);
    setEditorDraft(prev => (prev ? { ...prev, amount: v, amb: null } : null));
  };

  const handleTypeChange = (t: 'expense' | 'income') => {
    setEditorDraft(prev => {
      if (!prev) return null;
      return {
        ...prev,
        type: t,
        categoryId: null,
        costType: t === 'income' ? 'opex' : prev.costType,
        split: t === 'income' ? { ...prev.split, on: false } : prev.split
      };
    });
  };

  const handleCostTypeChange = (ct: 'opex' | 'capex') => {
    setEditorDraft(prev => {
      if (!prev) return null;
      const copy = { ...prev, categoryId: null, wpId: null };
      setCostType(copy, ct);
      return copy;
    });
  };

  const handlePropSelect = (propId: string) => {
    setEditorDraft(prev => {
      if (!prev) return null;
      const copy = { ...prev };
      setProperty(copy, propId);
      return copy;
    });
  };

  const handleAmbPick = (multiplier: number) => {
    if (!d.amb) return;
    const newAmt = Math.round(d.amb.base * multiplier);
    setEditorDraft(prev => (prev ? { ...prev, amount: newAmt, amb: null } : null));
  };

  const rc = d.receiptId ? state.receipts[d.receiptId] : null;

  return (
    <div className="ov">
      <div className="ovhead">
        <button className="iconbtn" onClick={closeOverlay} aria-label="Quay lại">
          <ChevronLeft size={22} />
        </button>
        <h2>{wasConfirmed ? 'Sửa giao dịch' : 'Xác nhận giao dịch'}</h2>
        <span className="tag">{srcLabel(d.source)}</span>
      </div>

      <div className="scroll">
        {d.source === 'voice' && d.voiceText ? (
          <div className="quote">“{d.voiceText}”</div>
        ) : null}

        {d.source === 'receipt' ? (
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', margin: '4px 0' }}>
            <button
              onClick={() => {
                if (d.receiptId) openOverlay({ k: 'image', id: d.receiptId });
              }}
              aria-label="Xem ảnh hóa đơn"
            >
              {d.receiptId && images[d.receiptId] ? (
                <img
                  className="thumb"
                  alt="Ảnh hóa đơn"
                  src={images[d.receiptId]}
                />
              ) : (
                <div
                  className="thumb"
                  style={{ display: 'grid', placeItems: 'center', color: 'var(--muted)' }}
                >
                  <Receipt size={24} />
                </div>
              )}
            </button>
            <div className="sm">
              <b>{rc ? rc.vendor : 'Hóa đơn'}</b>
              <div className="muted">
                {rc ? rc.items.map(i => i[0]).slice(0, 3).join(', ') : 'Dữ liệu mẫu, chưa có ảnh'}
              </div>
            </div>
          </div>
        ) : null}

        <div className="amtbox">
          <label className="lbl" htmlFor="amt">
            Số tiền (VND)
          </label>
          <input
            id="amt"
            type="text"
            inputMode="numeric"
            value={d.amount ? nf.format(d.amount) : ''}
            onChange={e => handleAmountChange(e.target.value)}
            placeholder="0"
            autoComplete="off"
          />
          <div className="words" id="words">
            <span className="mark">{vnWords(d.amount)}</span>
          </div>
        </div>

        {d.amb ? (
          <div className="banner warn" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <AlertTriangle size={18} />
              <div>
                Bạn nói “{d.amb.base}T”. Đây là nghìn hay triệu? Chọn một để tiếp tục.
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
              <button className="btn" onClick={() => handleAmbPick(1000)}>
                {vnd(d.amb.base * 1000)}
              </button>
              <button className="btn" onClick={() => handleAmbPick(1000000)}>
                {vnd(d.amb.base * 1000000)}
              </button>
            </div>
          </div>
        ) : null}

        <div className="field">
          <div className="seg">
            <button
              className={d.type === 'expense' ? 'on' : ''}
              onClick={() => handleTypeChange('expense')}
            >
              Chi
            </button>
            <button
              className={d.type === 'income' ? 'on' : ''}
              onClick={() => handleTypeChange('income')}
            >
              Thu
            </button>
          </div>
        </div>

        {d.type === 'expense' ? (
          <div className="field">
            <div className="seg">
              <button
                className={d.costType === 'opex' ? 'on' : ''}
                onClick={() => handleCostTypeChange('opex')}
              >
                Chi vận hành
              </button>
              <button
                className={d.costType === 'capex' ? 'on' : ''}
                onClick={() => handleCostTypeChange('capex')}
              >
                Đầu tư xây dựng
              </button>
            </div>
          </div>
        ) : null}

        {!d.split.on ? (
          <div className="field">
            <label>
              Homestay
              {!d.propertyId ? <em>chưa chọn</em> : null}
            </label>
            <div className="chips">
              {pool.map(p => (
                <button
                  key={p.id}
                  className={`chip ${d.propertyId === p.id ? 'on' : ''} ${
                    !d.propertyId ? 'miss' : ''
                  }`}
                  onClick={() => handlePropSelect(p.id)}
                >
                  {p.shared ? p.name : p.code}
                  <small>{p.shared ? '' : p.name}</small>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {d.type === 'income' || d.costType === 'opex' ? (
          <div className="field">
            <label>
              Hạng mục
              {!d.categoryId ? <em>chưa chọn</em> : null}
            </label>
            <div className="chips wrap">
              {CATS.filter(c => c.type === d.type).map(c => (
                <button
                  key={c.id}
                  className={`chip ${d.categoryId === c.id ? 'on' : ''} ${
                    !d.categoryId ? 'miss' : ''
                  }`}
                  onClick={() => setEditorDraft(prev => (prev ? { ...prev, categoryId: c.id } : null))}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="field">
              <label>
                Hạng mục thi công
                {!d.wpId ? <em>chưa chọn</em> : null}
              </label>
              {d.split.on || d.propertyId ? (
                (() => {
                  const pr = d.propertyId ? activeProject(d.propertyId) : null;
                  const pj =
                    pr ||
                    activeProject(Object.keys(d.split.sel).filter(k => d.split.sel[k])[0] || '') ||
                    state.projects[1];
                  const ws = pj ? wpsOf(pj.id) : [];
                  const grp: Record<string, (typeof ws)[0][]> = {};
                  ws.forEach(w => {
                    (grp[w.group] = grp[w.group] || []).push(w);
                  });

                  return (
                    <>
                      {pj ? (
                        <div className="xs muted" style={{ marginBottom: 6 }}>
                          Dự án: {pj.name}
                        </div>
                      ) : null}
                      <select
                        value={d.wpId || ''}
                        onChange={e => {
                          const wid = e.target.value || null;
                          setEditorDraft(prev => {
                            if (!prev) return null;
                            const w = wid ? state.wps.find(x => x.id === wid) : null;
                            const cId =
                              w && WP_CONTRACTOR[w.name] ? WP_CONTRACTOR[w.name] : prev.contractorId;
                            return { ...prev, wpId: wid, contractorId: cId };
                          });
                        }}
                      >
                        <option value="">Chọn hạng mục</option>
                        {Object.keys(grp).map(g => (
                          <optgroup key={g} label={g}>
                            {grp[g].map(w => (
                              <option key={w.id} value={w.id}>
                                {w.name}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </>
                  );
                })()
              ) : (
                <div className="banner err" style={{ margin: 0 }}>
                  Chọn homestay trước để thấy hạng mục thi công.
                </div>
              )}
            </div>

            <div className="field">
              <label>Nhà thầu (không bắt buộc)</label>
              <select
                value={d.contractorId || ''}
                onChange={e =>
                  setEditorDraft(prev => (prev ? { ...prev, contractorId: e.target.value || null } : null))
                }
              >
                <option value="">Không chọn</option>
                {CONTRACTORS.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 10 }}>
          <div className="field" style={{ margin: '6px 0' }}>
            <label htmlFor="dt">Ngày</label>
            <input
              id="dt"
              type="date"
              value={d.date}
              onChange={e =>
                setEditorDraft(prev => (prev ? { ...prev, date: e.target.value } : null))
              }
            />
          </div>
          <div className="field" style={{ margin: '6px 0' }}>
            <label htmlFor="nt">Ghi chú</label>
            <input
              id="nt"
              type="text"
              value={d.note}
              onChange={e =>
                setEditorDraft(prev => (prev ? { ...prev, note: e.target.value } : null))
              }
            />
          </div>
        </div>

        {d.type === 'expense' ? (
          <div className="panel" style={{ marginTop: 14 }}>
            <div className="switch">
              <div>
                <b>Chia cho nhiều homestay</b>
                <div className="xs muted">Dùng khi mua chung hoặc một thợ làm nhiều nhà</div>
              </div>
              <input
                type="checkbox"
                checked={d.split.on}
                onChange={e => {
                  const on = e.target.checked;
                  setEditorDraft(prev => {
                    if (!prev) return null;
                    if (on) {
                      const sel: Record<string, boolean> = {};
                      if (prev.propertyId) sel[prev.propertyId] = true;
                      return {
                        ...prev,
                        split: { on: true, mode: 'even', sel, pct: {} }
                      };
                    } else {
                      const ids = Object.keys(prev.split.sel).filter(k => prev.split.sel[k]);
                      return {
                        ...prev,
                        propertyId: ids.length && !prev.propertyId ? ids[0] : prev.propertyId,
                        split: { on: false, mode: 'even', sel: {}, pct: {} }
                      };
                    }
                  });
                }}
                aria-label="Chia cho nhiều homestay"
              />
            </div>

            {d.split.on ? (
              <>
                <div className="seg" style={{ margin: '10px 0' }}>
                  <button
                    className={d.split.mode === 'even' ? 'on' : ''}
                    onClick={() =>
                      setEditorDraft(prev =>
                        prev ? { ...prev, split: { ...prev.split, mode: 'even' } } : null
                      )
                    }
                  >
                    Chia đều
                  </button>
                  <button
                    className={d.split.mode === 'pct' ? 'on' : ''}
                    onClick={() =>
                      setEditorDraft(prev => {
                        if (!prev) return null;
                        const ids = Object.keys(prev.split.sel).filter(k => prev.split.sel[k]);
                        const nextPct = { ...prev.split.pct };
                        ids.forEach(id => {
                          if (nextPct[id] == null || nextPct[id] === 0) {
                            nextPct[id] = +(100 / Math.max(1, ids.length)).toFixed(2);
                          }
                        });
                        return {
                          ...prev,
                          split: { ...prev.split, mode: 'pct', pct: nextPct }
                        };
                      })
                    }
                  >
                    Theo tỷ lệ
                  </button>
                </div>

                {pool.map(p => {
                  const on = Boolean(d.split.sel[p.id]);
                  const selCount = Object.keys(d.split.sel).filter(k => d.split.sel[k]).length;
                  const estimatedShare =
                    on && d.amount > 0
                      ? d.split.mode === 'even'
                        ? Math.floor(d.amount / Math.max(1, selCount))
                        : Math.round((d.amount * (d.split.pct[p.id] || 0)) / 100)
                      : 0;

                  return (
                    <div key={p.id} className="row" style={{ padding: '8px 0' }}>
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={e => {
                          const checked = e.target.checked;
                          setEditorDraft(prev => {
                            if (!prev) return null;
                            const nextSel = { ...prev.split.sel, [p.id]: checked };
                            return {
                              ...prev,
                              split: { ...prev.split, sel: nextSel }
                            };
                          });
                        }}
                        style={{ width: 22, height: 22, accentColor: 'var(--primary)' }}
                        aria-label={p.name}
                      />
                      <div className="grow">{p.shared ? p.name : `${p.code} ${p.name}`}</div>
                      {on && d.split.mode === 'pct' ? (
                        <>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="1"
                            value={d.split.pct[p.id] || 0}
                            onChange={e => {
                              const val = parseFloat(e.target.value) || 0;
                              setEditorDraft(prev => {
                                if (!prev) return null;
                                return {
                                  ...prev,
                                  split: {
                                    ...prev.split,
                                    pct: { ...prev.split.pct, [p.id]: val }
                                  }
                                };
                              });
                            }}
                            style={{ width: 72, minHeight: 36, padding: '6px 8px' }}
                            aria-label="Tỷ lệ phần trăm"
                          />
                          <span className="muted">%</span>
                        </>
                      ) : null}
                      {on && d.amount > 0 ? (
                        <span
                          className="num xs muted"
                          style={{ minWidth: 70, textAlign: 'right' }}
                        >
                          {vnd(estimatedShare)}
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </>
            ) : null}
          </div>
        ) : null}

        {dup ? (
          <div className="banner warn" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <AlertTriangle size={18} />
              <div>
                <b>Có thể trùng với khoản đã nhập</b>
                <div className="sm">
                  {dup.note || catName(dup)}, {vnd(dup.amount)}, {srcLabel(dup.source)} (
                  {dateLabel(dup.date)})
                </div>
              </div>
            </div>
            {d.source === 'receipt' && d.receiptId ? (
              <button
                className="btn"
                onClick={() => mergeDuplicate(dup.id)}
                style={{ marginTop: 8 }}
              >
                Ghép ảnh vào khoản đã có
              </button>
            ) : null}
          </div>
        ) : null}

        <div id="warnbox">
          {warns.map((w, i) => (
            <div
              key={i}
              className={`banner ${w.k === 'err' ? 'err' : w.k === 'warn' ? 'warn' : ''}`}
            >
              <AlertTriangle size={18} />
              <div>{w.m}</div>
            </div>
          ))}
          {errs.length > 0 ? (
            <div className="xs muted" style={{ margin: '10px 2px' }}>
              Cần hoàn tất: {errs.join('; ')}
            </div>
          ) : null}
        </div>
      </div>

      <div className="ovfoot" id="foot">
        {wasConfirmed ? (
          <>
            <button
              className="btn danger"
              onClick={() => openOverlay({ k: 'confirmDel', id: d.id! })}
              aria-label="Xóa"
            >
              <Trash2 size={18} />
            </button>
            <button
              className="btn primary"
              onClick={() => saveDraft(false)}
              disabled={errs.length > 0}
            >
              Lưu thay đổi
            </button>
          </>
        ) : (
          <>
            <button className="btn" onClick={() => saveDraft(true)}>
              Để vào Inbox
            </button>
            <button
              className="btn primary"
              onClick={() => saveDraft(false)}
              disabled={errs.length > 0}
            >
              Xác nhận và lưu
            </button>
          </>
        )}
      </div>
    </div>
  );
};
