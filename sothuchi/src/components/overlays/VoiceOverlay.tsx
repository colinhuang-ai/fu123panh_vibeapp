import React, { useState, useEffect, useRef } from 'react';
import { useLedger } from '../../context/LedgerContext';
import { parseVoice } from '../../utils/voiceParser';
import { ChevronLeft, Mic, AlertTriangle } from 'lucide-react';

const EXAMPLES = [
  '50T gọi thợ nhà số 3',
  'tiền điện homestay Hoa Sen 1 triệu 2',
  'ứng 50 triệu cho thầu điện nhà 5',
  'mua xi măng 12 triệu cho công trình Hoa Sen',
  'hôm qua giặt ủi khăn ga 800k nhà 2',
  'thiết kế nhà 9 năm mươi triệu'
];

export const VoiceOverlay: React.FC = () => {
  const { state, closeOverlay, startDraft, showToast } = useLedger();
  const [listening, setListening] = useState(false);
  const [text, setText] = useState('');
  const [err, setErr] = useState('');
  const recognitionRef = useRef<any>(null);

  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

  const stopMic = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // ignore
      }
    }
    setListening(false);
    recognitionRef.current = null;
  };

  useEffect(() => {
    return () => {
      stopMic();
    };
  }, []);

  const handleVoiceGo = (overrideText?: string) => {
    const speech = (overrideText || text).trim();
    if (!speech) {
      showToast('Chưa có câu lệnh để phân tích');
      return;
    }
    const r = parseVoice(speech, state);
    stopMic();
    closeOverlay();

    startDraft({
      source: 'voice',
      voiceText: speech,
      type: r.type,
      costType: r.costType,
      propertyId: r.propertyId,
      categoryId: r.categoryId,
      wpId: r.wpId,
      contractorId: r.contractorId,
      date: r.date,
      amount: r.amount,
      amb: r.amb,
      note: r.note,
      conf: r.conf,
      hint: r.hint,
      confidence:
        Math.min(r.conf.amount || 0, r.conf.property || 0.5, r.conf.category || 0.5) || 0.5
    });
  };

  const toggleMic = () => {
    if (listening) {
      stopMic();
      return;
    }
    setErr('');
    if (!SpeechRecognition) {
      setErr(
        'Trình duyệt này không hỗ trợ nhận giọng nói. Hãy gõ câu lệnh bên dưới hoặc chọn câu mẫu. Bản app di động dùng Whisper API nên không bị giới hạn này.'
      );
      return;
    }

    try {
      const r = new SpeechRecognition();
      r.lang = 'vi-VN';
      r.interimResults = true;
      r.continuous = false;
      recognitionRef.current = r;
      setText('');
      setListening(true);

      r.onresult = (e: any) => {
        let t = '';
        for (let i = 0; i < e.results.length; i++) {
          t += e.results[i][0].transcript;
        }
        setText(t);
      };

      r.onerror = (e: any) => {
        setListening(false);
        setErr(
          e.error === 'not-allowed' || e.error === 'service-not-allowed'
            ? 'Không có quyền dùng micro trong khung này. Gõ câu lệnh bên dưới hoặc chọn câu mẫu để thử luồng.'
            : e.error === 'no-speech'
            ? 'Không nghe thấy giọng nói. Thử lại gần micro hơn.'
            : `Lỗi nhận giọng nói (${e.error}). Bạn có thể gõ câu lệnh bên dưới.`
        );
      };

      r.onend = () => {
        setListening(false);
        recognitionRef.current = null;
      };

      r.start();
    } catch (e) {
      setListening(false);
      setErr('Không bật được micro. Hãy gõ câu lệnh bên dưới.');
    }
  };

  return (
    <div className="ov">
      <div className="ovhead">
        <button className="iconbtn" onClick={closeOverlay} aria-label="Quay lại">
          <ChevronLeft size={22} />
        </button>
        <h2>Nói để ghi</h2>
      </div>

      <div className="scroll" style={{ textAlign: 'center' }}>
        <p className="muted sm" style={{ margin: '6px 20px' }}>
          Nói như bạn vẫn nói: số tiền, việc gì, homestay nào. Mọi thứ sẽ qua thẻ xác nhận trước khi
          vào sổ.
        </p>

        <button
          className={`mic ${listening ? 'on' : ''}`}
          onClick={toggleMic}
          aria-label={listening ? 'Dừng ghi âm' : 'Bắt đầu ghi âm'}
        >
          <Mic size={56} />
        </button>

        <div className={`wave ${listening ? 'on' : ''}`} aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </div>

        <div style={{ fontWeight: 600, margin: '6px 0' }}>
          {listening ? 'Đang nghe, nói xong thì chạm lại để dừng' : 'Chạm micro để bắt đầu'}
        </div>

        <div id="vtx" style={{ fontSize: 18, minHeight: 34, margin: '6px 8px' }}>
          {text ? `“${text}”` : ''}
        </div>

        {err ? (
          <div className="banner warn" style={{ textAlign: 'left' }}>
            <AlertTriangle size={18} />
            <div>{err}</div>
          </div>
        ) : null}

        <div style={{ textAlign: 'left', marginTop: 14 }}>
          <label className="lbl" htmlFor="vin">
            Hoặc gõ câu lệnh
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              id="vin"
              type="text"
              placeholder="50T gọi thợ nhà số 3"
              value={text}
              onChange={e => setText(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleVoiceGo();
                }
              }}
            />
            <button
              className="btn primary"
              onClick={() => handleVoiceGo()}
              style={{ flex: 'none' }}
            >
              Phân tích
            </button>
          </div>

          <div className="lbl" style={{ marginTop: 14 }}>
            Câu mẫu
          </div>
          <div className="chips wrap">
            {EXAMPLES.map((ex, i) => (
              <button
                key={i}
                className="chip"
                onClick={() => {
                  setText(ex);
                  handleVoiceGo(ex);
                }}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
