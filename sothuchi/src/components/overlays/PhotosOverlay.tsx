import React, { useState, useRef } from 'react';
import { useLedger, BatchReceiptEntry } from '../../context/LedgerContext';
import { sampleSpecs, makeImg, SampleReceiptSpec } from '../../utils/sampleImages';
import { delay, mulberry, hash, nf, todayStr, vnd } from '../../utils/format';
import { ChevronLeft, Check, Receipt as ReceiptIcon, AlertTriangle } from 'lucide-react';
import { Transaction, DraftTransaction } from '../../types';

interface PhotoItem {
  id: string;
  spec: SampleReceiptSpec;
  img: string;
  sel: boolean;
  state: 'ready' | 'proc' | 'done' | 'skip';
}

export const PhotosOverlay: React.FC = () => {
  const {
    state,
    addBatchReceipts,
    closeAllOverlays,
    setActiveTab,
    showToast,
    findDup
  } = useLedger();

  const [items, setItems] = useState<PhotoItem[]>([]);
  const [running, setRunning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selCount = items.filter(i => i.sel).length;

  const loadSample = () => {
    const specs = sampleSpecs();
    const loaded = specs.map(s => ({
      id: s.id,
      spec: s,
      img: makeImg(s),
      sel: true,
      state: 'ready' as const
    }));
    setItems(loaded);
  };

  const handleDeviceFiles = (files: FileList | null) => {
    if (!files || !files.length) return;
    const list = Array.from(files).slice(0, 12);
    let pending = list.length;
    const newItems: PhotoItem[] = [];

    list.forEach((f, k) => {
      const fr = new FileReader();
      fr.onload = () => {
        const im = new window.Image();
        im.onload = () => {
          try {
            const sc = Math.min(1, 480 / im.width);
            const c = document.createElement('canvas');
            c.width = im.width * sc;
            c.height = im.height * sc;
            c.getContext('2d')?.drawImage(im, 0, 0, c.width, c.height);
            finish(f, k, c.toDataURL('image/jpeg', 0.6));
          } catch (e) {
            finish(f, k, '');
          }
        };
        im.onerror = () => finish(f, k, '');
        im.src = fr.result as string;
      };
      fr.onerror = () => finish(f, k, '');
      fr.readAsDataURL(f);
    });

    function finish(f: File, k: number, url: string) {
      const rnd = mulberry(hash(f.name + f.size + k));
      const tot = Math.round((80e3 + rnd() * 2.3e6) / 1000) * 1000;
      newItems.push({
        id: 'U' + Date.now() + k,
        img: url,
        sel: true,
        state: 'ready',
        spec: {
          id: 'U' + Date.now() + k,
          kind: 'receipt',
          real: true,
          vendor: `Hóa đơn tải lên ${k + 1}`,
          items: [['(OCR giả lập)', '1', nf.format(tot)]],
          total: tot,
          date: todayStr(),
          conf: 0.55,
          hint: null
        }
      });
      if (--pending === 0) {
        newItems.sort((a, b) => a.id.localeCompare(b.id));
        setItems(newItems);
      }
    }
  };

  const toggleSelect = (id: string) => {
    if (running) return;
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, sel: !item.sel } : item))
    );
  };

  const processPhotos = async () => {
    if (running || !selCount) return;
    setRunning(true);

    let made = 0;
    let skipped = 0;
    const selected = items.filter(i => i.sel);
    const batchEntries: BatchReceiptEntry[] = [];
    let seqCursor = state.seq;
    let auditIdCursor = state.audit.reduce((m, r) => Math.max(m, r.id), 0);

    for (let idx = 0; idx < selected.length; idx++) {
      const it = selected[idx];

      setItems(prev =>
        prev.map(item => (item.id === it.id ? { ...item, state: 'proc' } : item))
      );
      await delay(620);

      if (it.spec.kind === 'scene') {
        setItems(prev =>
          prev.map(item => (item.id === it.id ? { ...item, state: 'skip' } : item))
        );
        skipped++;
      } else {
        const rid = 'r' + seqCursor++;
        const txId = 't' + seqCursor++;
        const hint = it.spec.hint || {};

        const draftData: DraftTransaction = {
          id: null,
          source: 'receipt',
          receiptId: rid,
          amount: it.spec.total,
          date: it.spec.date,
          note:
            it.spec.vendor +
            (it.spec.items.length && !it.spec.real
              ? ` (${it.spec.items.map(x => x[0]).slice(0, 2).join(', ')})`
              : ''),
          costType: hint.costType || 'opex',
          categoryId: hint.catId || null,
          hint: hint.wpName ? { wpName: hint.wpName } : null,
          conf: {
            amount: it.spec.conf,
            property: 0,
            category: hint.catId || hint.wpName ? 0.6 : 0
          },
          confidence: it.spec.conf,
          type: 'expense',
          propertyId: null,
          wpId: null,
          contractorId: null,
          voiceText: '',
          allocations: null,
          split: { on: false, mode: 'even', sel: {}, pct: {} }
        };

        const dup = findDup(draftData);

        const newTx: Transaction = {
          id: txId,
          propertyId: null,
          type: 'expense',
          costType: hint.costType || 'opex',
          amount: it.spec.total,
          categoryId: hint.catId || null,
          projectId: null,
          wpId: null,
          contractorId: null,
          date: it.spec.date,
          note: draftData.note,
          source: 'receipt',
          status: 'draft',
          confidence: it.spec.conf,
          receiptId: rid,
          voiceText: '',
          allocations: null,
          flags: [],
          conf: draftData.conf,
          hint: draftData.hint,
          dupOf: dup ? dup.id : null,
          createdAt: Date.now()
        };

        batchEntries.push({
          receipt: {
            id: rid,
            vendor: it.spec.vendor,
            total: it.spec.total,
            date: it.spec.date,
            items: it.spec.items,
            conf: it.spec.conf
          },
          imageData: it.img || undefined,
          tx: newTx,
          auditRecord: {
            id: ++auditIdCursor,
            txId: newTx.id,
            at: Date.now(),
            action: 'Đọc từ ảnh',
            detail: vnd(newTx.amount)
          }
        });

        setItems(prev =>
          prev.map(item => (item.id === it.id ? { ...item, state: 'done' } : item))
        );
        made++;
      }
    }

    addBatchReceipts(batchEntries, seqCursor);

    setRunning(false);
    await delay(450);
    closeAllOverlays();
    setActiveTab('inbox');
    showToast(
      `Đã đọc ${made} ảnh vào Inbox${
        skipped ? `, bỏ qua ${skipped} ảnh không phải hóa đơn` : ''
      }`
    );
  };

  return (
    <div className="ov">
      <div className="ovhead">
        <button className="iconbtn" onClick={closeAllOverlays} aria-label="Quay lại">
          <ChevronLeft size={22} />
        </button>
        <h2>Nhập ảnh hôm nay</h2>
      </div>

      <div className="scroll">
        {!items.length ? (
          <>
            <p className="muted sm" style={{ margin: '6px 2px 14px' }}>
              Trong app di động, bước này tự lấy các ảnh bạn chụp trong ngày từ thư viện. Bạn có thể
              chọn ảnh từ thiết bị hoặc dùng ngay bộ ảnh mẫu có sẵn.
            </p>

            <button
              className="btn hi block"
              onClick={loadSample}
              style={{ marginBottom: 10 }}
            >
              Dùng 6 ảnh mẫu hôm nay
            </button>

            <label className="btn block" style={{ cursor: 'pointer' }}>
              Chọn ảnh từ thiết bị
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                style={{ display: 'none' }}
                onChange={e => handleDeviceFiles(e.target.files)}
              />
            </label>

            <div className="banner" style={{ marginTop: 14 }}>
              <AlertTriangle size={18} />
              <div>
                Ảnh bạn tự chọn sẽ được mô phỏng OCR đọc hóa đơn. Bộ ảnh mẫu có sẵn các hóa đơn vật
                tư, điện máy, tạp hóa, và ảnh phong cảnh để thử nghiệm lọc thông minh.
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="muted sm" style={{ margin: '2px 2px 10px' }}>
              Đã tìm thấy {items.length} ảnh. Bỏ chọn ảnh không phải hóa đơn nếu muốn.
            </div>

            <div className="grid3">
              {items.map(item => (
                <button
                  key={item.id}
                  className={`ph ${item.sel ? 'on' : ''}`}
                  onClick={() => toggleSelect(item.id)}
                  aria-label={`Chọn ảnh ${item.spec.vendor}`}
                  disabled={running}
                >
                  {item.img ? (
                    <img alt={item.spec.vendor} src={item.img} />
                  ) : (
                    <div
                      style={{
                        display: 'grid',
                        placeItems: 'center',
                        height: '100%',
                        color: 'var(--muted)'
                      }}
                    >
                      <ReceiptIcon size={28} />
                    </div>
                  )}

                  <span className="ck">
                    {item.sel ? <Check size={14} /> : null}
                  </span>

                  {item.state !== 'ready' ? (
                    <span className="st">
                      {item.state === 'proc'
                        ? 'Đang đọc…'
                        : item.state === 'done'
                        ? 'Đã đọc xong'
                        : 'Không phải hóa đơn'}
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {items.length > 0 ? (
        <div className="ovfoot">
          <button
            className="btn primary"
            onClick={processPhotos}
            disabled={!selCount || running}
          >
            {running ? (
              <>
                <span className="spin"></span> Đang xử lý
              </>
            ) : (
              `Xử lý ${selCount} ảnh`
            )}
          </button>
        </div>
      ) : null}
    </div>
  );
};
