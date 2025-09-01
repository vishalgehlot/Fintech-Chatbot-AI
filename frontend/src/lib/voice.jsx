export const hasSpeech = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

export function createRecognizer(onResult, onEnd) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  const r = new SR();
  r.lang = "en-IN";
  r.interimResults = false;
  r.maxAlternatives = 1;
  r.onresult = (e) => {
    const text = e.results[0][0].transcript;
    onResult?.(text);
  };
  r.onend = () => onEnd?.();
  r.onerror = () => onEnd?.();
  return r;
}

export function speak(text) {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-IN";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}
