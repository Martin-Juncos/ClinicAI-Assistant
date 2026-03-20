const SESSION_KEY = "clinicai-session-id";

export function getOrCreateSessionId() {
  const existing = window.localStorage.getItem(SESSION_KEY);

  if (existing) {
    return existing;
  }

  const nextValue = crypto.randomUUID();
  window.localStorage.setItem(SESSION_KEY, nextValue);
  return nextValue;
}
