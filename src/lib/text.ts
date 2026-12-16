// DB-managed copy sometimes contains emojis; the UI uses icon components instead.
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B06}\u{23E9}-\u{23FF}\u{FE0F}\u{200D}]/gu;
export const stripEmoji = (s?: string | null) => (s ?? "").replace(EMOJI, "").replace(/\s{2,}/g, " ").trim();
