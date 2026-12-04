import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  onFallbackContact?: () => void;
}

export function WhatsAppButton({ onFallbackContact }: WhatsAppButtonProps) {
  const phoneDigits = '8801717149453';
  const text = encodeURIComponent(
    'Hello Global Education Expert, I would like to inquire about study abroad admissions and consultation slots.'
  );
  const href = `https://wa.me/${phoneDigits}?text=${text}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Global Education Expert on WhatsApp"
      onClick={() => {
        if (onFallbackContact) {
          onFallbackContact();
        }
      }}
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-700/95 px-0 text-white shadow-[0_10px_28px_rgba(5,150,105,0.4)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 sm:right-5 sm:bottom-5 sm:w-auto sm:px-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
      title="Chat on WhatsApp"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden text-xs font-semibold tracking-wide whitespace-nowrap sm:inline">
        WhatsApp Advisor
      </span>
    </a>
  );
}
