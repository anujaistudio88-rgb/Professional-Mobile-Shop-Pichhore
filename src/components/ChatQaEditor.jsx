import { api } from '../lib/api.js';
import { inputClass, labelClass } from '../lib/styles.js';
import { Trash2Icon } from 'lucide-react';
import { useState } from 'react';

export function ChatQaEditor({ state, showToast, reload }) {
  let [question, setQuestion] = useState(''),
    [answer, setAnswer] = useState(''),
    save = async () => {
      if (!question.trim() || !answer.trim()) {
        showToast('Sawal aur jawab dono likho');
        return;
      }
      try {
        (await api.addChatQa({
          question,
          answer,
        }),
          setQuestion(''),
          setAnswer(''),
          showToast('Chatbot me sawal save ho gaya 🤖'),
          reload());
      } catch {
        showToast('Save nahi hua');
      }
    };
  return (
    <div>
      <p className="text-[12px] font-semibold text-[var(--muted)]">
        Jo sawal-jawab yahan save karoge, chatbot wahi jawab dega.
      </p>
      <div className="mt-3 space-y-2.5">
        <div>
          <label className={labelClass}>Sawal</label>
          <input
            value={question}
            onChange={(c) => setQuestion(c.target.value)}
            placeholder="Jaise: Dukaan kab khulti hai?"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Jawab</label>
          <textarea
            value={answer}
            onChange={(c) => setAnswer(c.target.value)}
            rows={3}
            placeholder="Jaise: Subah 10 baje se raat 9 baje tak."
            className={inputClass}
          />
        </div>
        <button
          onClick={() => void save()}
          className="w-full rounded-xl bg-[var(--blue)] py-3 text-[13.5px] font-extrabold text-white active:scale-[.98]"
        >
          Sawal Save Karo
        </button>
      </div>
      <h4 className="mt-4 text-[13.5px] font-extrabold text-[var(--navy)]">
        Save kiye hue sawal ({state.chatQa.length})
      </h4>
      {state.chatQa.length === 0 && (
        <p className="mt-1.5 text-[12px] font-semibold text-[var(--muted)]">Abhi koi sawal save nahi hai.</p>
      )}
      <div className="mt-2 space-y-2">
        {state.chatQa.map((c) => (
          <div
            key={c.id}
            className="flex items-start gap-2 rounded-xl border border-[var(--line)] bg-white p-3"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[12.5px] font-extrabold text-[var(--navy)] [overflow-wrap:anywhere]">
                {'Q: '}
                {c.question}
              </div>
              <div className="mt-0.5 text-[12px] font-medium text-[var(--muted)] [overflow-wrap:anywhere]">
                {'A: '}
                {c.answer}
              </div>
            </div>
            <button
              aria-label="Delete sawal"
              onClick={async () => {
                try {
                  (await api.deleteChatQa({
                    id: c.id,
                  }),
                    showToast('Sawal hata diya'),
                    reload());
                } catch {
                  showToast('Delete nahi hua');
                }
              }}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-red-50 text-red-600 active:scale-90"
            >
              <Trash2Icon className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
