import { getChatReply } from '../lib/chatbot.js';
import { BotIcon, SendIcon, XIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function ChatWindow({ state, close, goTab }) {
  let [messages, setMessages] = useState([]),
    greeting = `Namaste! 🙏 Main ${state.settings.shopName} ka chatbot hoon. Mobile ka rate, EMI, exchange, recharge ya repair — kuch bhi pucho!`,
    [draft, setDraft] = useState(''),
    listRef = useRef(null);
  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages]);
  let send = (_) => {
      let E = _.trim();
      if (!E) return;
      (setMessages((k) => [
        ...k,
        {
          from: 'me',
          text: E,
        },
      ]),
        setDraft(''),
        window.setTimeout(
          () =>
            setMessages((k) => [
              ...k,
              {
                from: 'bot',
                text: getChatReply(E, state),
              },
            ]),
          450,
        ));
    },
    suggestions = [
      'Vivo Y200 ka rate?',
      'EMI kaise milegi?',
      'Exchange offer kya hai?',
      'Recharge karna hai',
      'Mobile repair',
      'Dukaan kahan hai?',
      ...state.chatQa.slice(0, 3).map((_) => _.question),
    ];
  return (
    <div className="pop fixed bottom-[168px] right-[max(.75rem,calc(50vw-204px))] z-40 flex max-h-[62vh] w-[min(340px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[22px] bg-white shadow-2xl ring-1 ring-[var(--line)]">
      <div
        className="flex items-center gap-2.5 px-4 py-3 text-white"
        style={{
          background: 'linear-gradient(120deg,#7c3aed,#2563eb)',
        }}
      >
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-white/20">
          <BotIcon className="h-5 w-5" />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-white" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-extrabold">{state.settings.shopName}</div>
          <div className="text-[10.5px] font-semibold text-blue-100">Online • turant jawab</div>
        </div>
        <button
          aria-label="Chat band karo"
          onClick={close}
          className="grid h-8 w-8 place-items-center rounded-full bg-white/20 active:scale-90"
        >
          <XIcon className="h-4 w-4" />
        </button>
      </div>
      <div ref={listRef} className="min-h-[180px] flex-1 space-y-2 overflow-y-auto bg-blue-50/50 px-3 py-3">
        <div className="max-w-[86%] rounded-2xl rounded-bl-md bg-white px-3 py-2 text-[12.5px] font-medium leading-relaxed text-[var(--ink)] shadow-sm [overflow-wrap:anywhere]">
          {greeting}
        </div>
        {messages.map((_, E) => (
          <div
            key={E}
            className={`max-w-[86%] rounded-2xl px-3 py-2 text-[12.5px] font-medium leading-relaxed [overflow-wrap:anywhere] ${_.from === 'me' ? 'ml-auto rounded-br-md bg-[var(--blue)] text-white' : 'rounded-bl-md bg-white text-[var(--ink)] shadow-sm'}`}
          >
            {_.text}
          </div>
        ))}
      </div>
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-3 py-2">
        {suggestions.map((_) => (
          <button
            key={_}
            onClick={() => send(_)}
            className="shrink-0 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-[11px] font-bold text-[var(--blue)] active:scale-95"
          >
            {_}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 border-t border-[var(--line)] px-3 py-2.5">
        <input
          value={draft}
          onChange={(_) => setDraft(_.target.value)}
          onKeyDown={(_) => _.key === 'Enter' && send(draft)}
          placeholder="Apna sawal likho..."
          className="min-w-0 flex-1 rounded-full bg-blue-50/70 px-3.5 py-2.5 text-[13px] font-medium outline-none placeholder:text-[#98a2b3]"
        />
        <button
          aria-label="Bhejo"
          onClick={() => send(draft)}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--blue)] text-white shadow-md active:scale-90"
        >
          <SendIcon className="h-4 w-4" />
        </button>
      </div>
      <button
        onClick={() => {
          (close(), goTab('Shop'));
        }}
        className="bg-blue-50 py-2 text-[11.5px] font-extrabold text-[var(--blue)]"
      >
        🛍️ Shop me saare mobile dekho
      </button>
    </div>
  );
}
