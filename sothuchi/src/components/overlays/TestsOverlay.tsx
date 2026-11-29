import React, { useMemo } from 'react';
import { useLedger } from '../../context/LedgerContext';
import { runTests } from '../../utils/tests';
import { short } from '../../utils/format';
import { ChevronLeft } from 'lucide-react';

export const TestsOverlay: React.FC = () => {
  const { closeOverlay } = useLedger();

  const r = useMemo(() => runTests(), []);

  const lab: Record<string, string> = {
    amount: 'Số tiền',
    cost: 'Vận hành / đầu tư',
    prop: 'Homestay',
    cat: 'Hạng mục',
    amb: 'Đơn vị mơ hồ',
    date: 'Ngày',
    type: 'Thu / chi'
  };

  const bad = r.rows.filter(x => x.fails.length);
  const ok = r.rows.length - bad.length;

  return (
    <div className="ov">
      <div className="ovhead">
        <button className="iconbtn" onClick={closeOverlay} aria-label="Quay lại">
          <ChevronLeft size={22} />
        </button>
        <h2>Kiểm tra parser</h2>
      </div>

      <div className="scroll">
        <div className="muted sm" style={{ margin: '0 2px 10px' }}>
          Chạy trên dữ liệu mẫu sạch. Mỗi dòng là một câu nói tiếng Việt thực tế.
        </div>

        <table className="t">
          <tbody>
            {Object.keys(lab).map(k => (
              <tr key={k}>
                <td>{lab[k]}</td>
                <td className="num">
                  <b>
                    {r.stats[k][0]}/{r.stats[k][1]}
                  </b>
                </td>
                <td className="num muted">
                  {Math.round((r.stats[k][0] / Math.max(1, r.stats[k][1])) * 100)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="sect">
          {ok}/{r.rows.length} câu đúng hoàn toàn
        </div>

        {bad.length > 0 ? (
          <div className="panel" style={{ padding: '2px 14px' }}>
            {bad.map((x, i) => (
              <div
                key={i}
                className="row"
                style={{ flexDirection: 'column', alignItems: 'stretch', gap: 2 }}
              >
                <div className="t" style={{ whiteSpace: 'normal' }}>
                  “{x.t}”
                </div>
                <div className="xs out">{x.fails.join('; ')}</div>
              </div>
            ))}
          </div>
        ) : null}

        <div className="sect">Tất cả câu</div>
        <div className="panel" style={{ padding: '2px 14px' }}>
          {r.rows.map((x, i) => (
            <div key={i} className="row" style={{ padding: '8px 0' }}>
              <span className={`tag ${x.fails.length ? 'err' : 'ok'}`}>
                {x.fails.length ? 'Sai' : 'Đúng'}
              </span>
              <div className="grow sm">{x.t}</div>
              <span className="num xs muted">{short(x.amount)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
