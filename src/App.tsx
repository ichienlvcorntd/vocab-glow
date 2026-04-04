import { useEffect, useRef, useState } from "react";
import { supabase } from "./supabase";

type Word = {
  word: string;
  pos: string;
  ipa: string;
  meaning: string;
};

type Deck = {
  name: string;
  words: Word[];
};

export default function App() {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [deckIndex, setDeckIndex] = useState(0);
  const [tab, setTab] = useState("vocab");
  const [input, setInput] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [flashFlipped, setFlashFlipped] = useState(false);

  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [hasScoredCurrent, setHasScoredCurrent] = useState(false);
  const [loading, setLoading] = useState(true);

  const [autoPlay, setAutoPlay] = useState(false);
  const [frontDelay, setFrontDelay] = useState(2200);
  const [backDelay, setBackDelay] = useState(2200);

  const [voicesReady, setVoicesReady] = useState(false);
  const [viVoiceName, setViVoiceName] = useState("Đang tìm...");
  const [enVoiceName, setEnVoiceName] = useState("Đang tìm...");

  const flashcardRef = useRef<HTMLDivElement | null>(null);
  const autoTimerRef = useRef<number | null>(null);

  useEffect(() => {
    loadWords();
  }, []);

  useEffect(() => {
    const loadVoices = () => {
      const voices = speechSynthesis.getVoices();
      const vi = pickBestVoice("vi", voices);
      const en = pickBestVoice("en", voices);

      setViVoiceName(vi ? `${vi.name} (${vi.lang})` : "Không thấy voice tiếng Việt tốt");
      setEnVoiceName(en ? `${en.name} (${en.lang})` : "Không thấy voice tiếng Anh tốt");
      setVoicesReady(true);
    };

    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  async function loadWords() {
    setLoading(true);

    const { data, error } = await supabase
      .from("vocab")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Load words error:", error);
      setLoading(false);
      return;
    }

    const deckMap: Record<string, Word[]> = {};

    (data || []).forEach((row: any) => {
      const name = row.deck || "Default";

      if (!deckMap[name]) deckMap[name] = [];

      deckMap[name].push({
        word: row.word || "",
        pos: row.pos || "",
        ipa: row.ipa || "—",
        meaning: row.meaning || "",
      });
    });

    const newDecks = Object.keys(deckMap).map((name) => ({
      name,
      words: deckMap[name],
    }));

    setDecks(newDecks);
    setDeckIndex(0);
    setPracticeIndex(0);
    setLoading(false);
  }

  const deck = decks[deckIndex];
  const current = deck?.words?.[practiceIndex];

  function pickBestVoice(lang: "en" | "vi", voicesParam?: SpeechSynthesisVoice[]) {
    const voices = voicesParam || speechSynthesis.getVoices();
    if (!voices.length) return null;

    if (lang === "vi") {
      return (
        voices.find((v) => v.lang.toLowerCase() === "vi-vn") ||
        voices.find((v) => /google tiếng việt/i.test(v.name)) ||
        voices.find((v) => /microsoft hoaimy|linh/i.test(v.name)) ||
        voices.find((v) => /vietnamese|tiếng việt|vietnam/i.test(v.name)) ||
        voices.find((v) => v.lang.toLowerCase().startsWith("vi")) ||
        null
      );
    }

    const englishVoices = voices.filter((v) =>
      v.lang.toLowerCase().startsWith("en")
    );

    if (!englishVoices.length) return null;

    return (
      englishVoices.find((v) => v.lang.toLowerCase() === "en-us") ||
      englishVoices.find((v) => v.lang.toLowerCase() === "en-gb") ||
      englishVoices.find((v) => /google/i.test(v.name)) ||
      englishVoices.find((v) => /microsoft|aria|jenny|davis|samantha/i.test(v.name)) ||
      englishVoices[0]
    );
  }

  const speak = (text: string, lang: "en" | "vi" = "en") => {
    if (!text?.trim()) return;

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = pickBestVoice(lang);

    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = lang === "vi" ? "vi-VN" : "en-US";
    }

    utterance.rate = lang === "vi" ? 0.9 : 0.95;
    utterance.pitch = 1;

    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  };

  const clearAutoTimer = () => {
    if (autoTimerRef.current) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  };

  const oxford = (w: string) =>
    `https://www.oxfordlearnersdictionaries.com/definition/english/${w
      .toLowerCase()
      .replace(/[()]/g, "")
      .replace(/ /g, "-")}`;

  const resetProgress = () => {
    clearAutoTimer();
    speechSynthesis.cancel();
    setAutoPlay(false);
    setPracticeIndex(0);
    setInput("");
    setShowAnswer(false);
    setFlashFlipped(false);
    setCorrectCount(0);
    setWrongCount(0);
    setAnsweredCount(0);
    setHasScoredCurrent(false);
  };

  const shuffle = () => {
    if (!deck) return;
    const shuffled = [...deck.words].sort(() => Math.random() - 0.5);
    const newDecks = [...decks];
    newDecks[deckIndex] = { ...deck, words: shuffled };
    setDecks(newDecks);
    resetProgress();
  };

  const next = () => {
    if (!deck) return;
    clearAutoTimer();
    speechSynthesis.cancel();
    setPracticeIndex((prev) => (prev + 1) % deck.words.length);
    setInput("");
    setShowAnswer(false);
    setFlashFlipped(false);
    setHasScoredCurrent(false);
  };

  const prev = () => {
    if (!deck) return;
    clearAutoTimer();
    speechSynthesis.cancel();
    setPracticeIndex((prev) => (prev - 1 + deck.words.length) % deck.words.length);
    setInput("");
    setShowAnswer(false);
    setFlashFlipped(false);
    setHasScoredCurrent(false);
  };

  const check = () => {
    if (!current) return;

    if (!hasScoredCurrent) {
      const isCorrectNow = input.trim().toLowerCase() === current.word.toLowerCase();
      setAnsweredCount((v) => v + 1);
      if (isCorrectNow) {
        setCorrectCount((v) => v + 1);
      } else {
        setWrongCount((v) => v + 1);
      }
      setHasScoredCurrent(true);
    }

    setShowAnswer(true);
  };

  useEffect(() => {
    clearAutoTimer();

    if (!autoPlay || tab !== "flash" || !deck || !current || !voicesReady) return;

    if (!flashFlipped) {
      speak(current.word, "en");

      autoTimerRef.current = window.setTimeout(() => {
        setFlashFlipped(true);
      }, frontDelay);
    } else {
      speak(current.meaning, "vi");

      autoTimerRef.current = window.setTimeout(() => {
        setPracticeIndex((prev) => (prev + 1) % deck.words.length);
        setFlashFlipped(false);
      }, backDelay);
    }

    return () => clearAutoTimer();
  }, [
    autoPlay,
    tab,
    deck,
    current,
    flashFlipped,
    frontDelay,
    backDelay,
    voicesReady,
  ]);

  useEffect(() => {
    if (tab === "flash" && flashcardRef.current) {
      flashcardRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [tab, practiceIndex, flashFlipped]);

  useEffect(() => {
    return () => {
      speechSynthesis.cancel();
      clearAutoTimer();
    };
  }, []);

  useEffect(() => {
    speechSynthesis.cancel();
    clearAutoTimer();
    setAutoPlay(false);
  }, [tab, deckIndex]);

  const isCorrect =
    !!current &&
    showAnswer &&
    input.trim().toLowerCase() === current.word.toLowerCase();

  const accuracy =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
          background:
            "linear-gradient(180deg, #fff7ed 0%, #fdf2f8 30%, #eef2ff 100%)",
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 800 }}>Đang tải dữ liệu...</div>
      </div>
    );
  }

  if (!deck || decks.length === 0) {
    return (
      <div
        style={{
          minHeight: "100vh",
          margin: 0,
          padding: 20,
          fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
          background:
            "linear-gradient(180deg, #fff7ed 0%, #fdf2f8 30%, #eef2ff 100%)",
          color: "#111827",
        }}
      >
        <div style={{ maxWidth: 460, margin: "60px auto" }}>
          <div
            style={{
              background: "rgba(255,255,255,0.9)",
              borderRadius: 28,
              padding: 24,
              boxShadow: "0 18px 40px rgba(15,23,42,0.08)",
              border: "1px solid rgba(255,255,255,0.8)",
            }}
          >
            <div style={{ fontSize: 32, fontWeight: 900, marginBottom: 10 }}>
              ✨ Vocab Glow
            </div>
            <div style={{ color: "#6b7280", lineHeight: 1.6 }}>
              Chưa có dữ liệu trong Supabase.
              <br />
              Bạn thêm từ trong bảng <b>vocab</b> là app sẽ hiện ngay.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        margin: 0,
        padding: 20,
        fontFamily:
          "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
        background:
          "linear-gradient(180deg, #fff7ed 0%, #fdf2f8 30%, #eef2ff 100%)",
        color: "#111827",
      }}
    >
      <div style={{ maxWidth: 460, margin: "0 auto" }}>
        <div
          style={{
            background: "rgba(255,255,255,0.82)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.7)",
            borderRadius: 28,
            padding: 22,
            boxShadow: "0 20px 50px rgba(79,70,229,0.12)",
            marginBottom: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 900,
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                }}
              >
                ✨ Vocab Glow
              </div>
              <div
                style={{
                  color: "#6b7280",
                  marginTop: 8,
                  fontSize: 14,
                }}
              >
                Học từ vựng như app riêng của bạn
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, color: "#9ca3af" }}>Deck</div>
              <div style={{ fontWeight: 800, fontSize: 24 }}>{deck.words.length}</div>
              <div style={{ fontSize: 12, color: "#9ca3af" }}>từ</div>
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <select
              value={deckIndex}
              onChange={(e) => {
                setDeckIndex(Number(e.target.value));
                resetProgress();
              }}
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: 16,
                border: "1px solid #e5e7eb",
                fontSize: 15,
                outline: "none",
                background: "white",
              }}
            >
              {decks.map((d, i) => (
                <option key={i} value={i}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 8,
              marginTop: 16,
            }}
          >
            {[
              { key: "vocab", label: "📚 Vocabulary" },
              { key: "practice", label: "✍️ Practice" },
              { key: "flash", label: "🃏 Flashcard" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setTab(item.key)}
                style={{
                  border: "none",
                  borderRadius: 16,
                  padding: "12px 10px",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  background:
                    tab === item.key
                      ? "linear-gradient(135deg, #2563eb, #7c3aed)"
                      : "#f3f4f6",
                  color: tab === item.key ? "white" : "#374151",
                  boxShadow:
                    tab === item.key
                      ? "0 10px 22px rgba(99,102,241,0.28)"
                      : "none",
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={shuffle}
            style={{
              marginTop: 14,
              width: "100%",
              border: "none",
              borderRadius: 18,
              padding: "15px 18px",
              fontWeight: 800,
              fontSize: 16,
              color: "white",
              cursor: "pointer",
              background: "linear-gradient(135deg, #2563eb, #7c3aed)",
              boxShadow: "0 14px 30px rgba(99,102,241,0.28)",
            }}
          >
            🔀 Shuffle deck này
          </button>
        </div>

        {tab === "vocab" && (
          <div>
            {deck.words.map((w, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.88)",
                  border: "1px solid rgba(255,255,255,0.8)",
                  borderRadius: 24,
                  padding: 20,
                  marginBottom: 16,
                  boxShadow: "0 14px 35px rgba(15,23,42,0.08)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 12,
                    alignItems: "flex-start",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontWeight: 900,
                        fontSize: 34,
                        lineHeight: 1.05,
                        letterSpacing: "-0.03em",
                        color: "#111827",
                      }}
                    >
                      {w.word}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        flexWrap: "wrap",
                        marginTop: 12,
                      }}
                    >
                      <span
                        style={{
                          padding: "6px 10px",
                          background: "#eef2ff",
                          borderRadius: 999,
                          fontSize: 12,
                          color: "#4338ca",
                          fontWeight: 700,
                        }}
                      >
                        {w.pos}
                      </span>

                      <span
                        style={{
                          padding: "6px 10px",
                          background: "#f5f3ff",
                          borderRadius: 999,
                          fontSize: 12,
                          color: "#6d28d9",
                          fontWeight: 700,
                        }}
                      >
                        {w.ipa}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => speak(w.word, "en")} style={iconButtonStyle}>🔊</button>
                    <a href={oxford(w.word)} target="_blank" rel="noreferrer">
                      <button style={iconButtonStyle}>🔗</button>
                    </a>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 16,
                    fontSize: 22,
                    lineHeight: 1.4,
                    color: "#374151",
                    fontWeight: 600,
                  }}
                >
                  {w.meaning}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "practice" && current && (
          <div
            style={{
              background: "rgba(255,255,255,0.9)",
              borderRadius: 28,
              padding: 22,
              boxShadow: "0 18px 40px rgba(15,23,42,0.08)",
              border: "1px solid rgba(255,255,255,0.8)",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <div style={statCardStyle}>
                <div style={statLabelStyle}>Đúng</div>
                <div style={statValueStyle}>{correctCount}</div>
              </div>
              <div style={statCardStyle}>
                <div style={statLabelStyle}>Sai</div>
                <div style={statValueStyle}>{wrongCount}</div>
              </div>
              <div style={statCardStyle}>
                <div style={statLabelStyle}>Đã làm</div>
                <div style={statValueStyle}>{answeredCount}</div>
              </div>
              <div style={statCardStyle}>
                <div style={statLabelStyle}>Độ chính xác</div>
                <div style={statValueStyle}>{accuracy}%</div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 16,
              }}
            >
              <div>
                <div style={{ fontSize: 34, fontWeight: 900 }}>Practice</div>
                <div style={{ color: "#6b7280", marginTop: 4 }}>
                  Word {practiceIndex + 1} / {deck.words.length}
                </div>
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => speak(current.word, "en")} style={iconButtonStyle}>🔊</button>
                <a href={oxford(current.word)} target="_blank" rel="noreferrer">
                  <button style={iconButtonStyle}>🔗</button>
                </a>
              </div>
            </div>

            <div
              style={{
                borderRadius: 24,
                padding: 22,
                background: "linear-gradient(135deg, #fff7ed, #fffbeb)",
                border: "1px solid #fed7aa",
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#c2410c",
                  marginBottom: 8,
                  letterSpacing: "0.02em",
                }}
              >
                Meaning
              </div>
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 900,
                  lineHeight: 1.25,
                  color: "#111827",
                }}
              >
                {current.meaning}
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 14,
                  marginBottom: 8,
                  color: "#374151",
                }}
              >
                Your answer
              </div>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type the word here..."
                style={{
                  width: "100%",
                  padding: "16px 18px",
                  borderRadius: 18,
                  border: "1px solid #d1d5db",
                  fontSize: 16,
                  outline: "none",
                  boxSizing: "border-box",
                  background: "white",
                }}
              />
            </div>

            {showAnswer && (
              <div
                style={{
                  marginTop: 16,
                  padding: 16,
                  borderRadius: 20,
                  fontWeight: 800,
                  fontSize: 16,
                  background: isCorrect ? "#ecfdf5" : "#fef2f2",
                  color: isCorrect ? "#166534" : "#b91c1c",
                  border: `1px solid ${isCorrect ? "#86efac" : "#fecaca"}`,
                }}
              >
                {isCorrect ? "✅ Chính xác rồi" : `❌ Sai rồi, đáp án: ${current.word}`}
              </div>
            )}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                marginTop: 18,
              }}
            >
              <button
                onClick={check}
                style={{
                  border: "none",
                  borderRadius: 18,
                  padding: "15px 16px",
                  background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                  color: "white",
                  fontWeight: 800,
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                Check
              </button>
              <button
                onClick={next}
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: 18,
                  padding: "15px 16px",
                  background: "white",
                  color: "#374151",
                  fontWeight: 800,
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {tab === "flash" && current && (
          <div
            style={{
              background: "rgba(255,255,255,0.9)",
              borderRadius: 28,
              padding: 22,
              boxShadow: "0 18px 40px rgba(15,23,42,0.08)",
              border: "1px solid rgba(255,255,255,0.8)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 16,
              }}
            >
              <div>
                <div style={{ fontSize: 34, fontWeight: 900 }}>Flashcard</div>
                <div style={{ color: "#6b7280", marginTop: 4 }}>
                  Card {practiceIndex + 1} / {deck.words.length}
                </div>
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={() =>
                    flashFlipped
                      ? speak(current.meaning, "vi")
                      : speak(current.word, "en")
                  }
                  style={iconButtonStyle}
                >
                  🔊
                </button>
                <a href={oxford(current.word)} target="_blank" rel="noreferrer">
                  <button style={iconButtonStyle}>🔗</button>
                </a>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <button
                onClick={() => setAutoPlay((v) => !v)}
                style={{
                  border: "none",
                  borderRadius: 18,
                  padding: "15px 16px",
                  background: autoPlay
                    ? "linear-gradient(135deg, #ef4444, #f97316)"
                    : "linear-gradient(135deg, #10b981, #2563eb)",
                  color: "white",
                  fontWeight: 800,
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                {autoPlay ? "⏸ Stop Auto" : "▶ Auto EN → VI"}
              </button>

              <button
                onClick={() => {
                  speechSynthesis.cancel();
                  if (flashFlipped) {
                    speak(current.meaning, "vi");
                  } else {
                    speak(current.word, "en");
                  }
                }}
                style={ghostButtonStyle}
              >
                🔊 Đọc lại
              </button>
            </div>

            <div
              style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: 20,
                padding: 14,
                marginBottom: 16,
              }}
            >
              <div style={{ fontWeight: 800, marginBottom: 10 }}>
                ⚙️ Auto đọc 2 mặt
              </div>

              <label style={{ display: "grid", gap: 6, marginBottom: 12 }}>
                <span style={{ fontWeight: 600 }}>
                  Mặt tiếng Anh: {Math.round(frontDelay / 100) / 10}s
                </span>
                <input
                  type="range"
                  min={1000}
                  max={5000}
                  step={200}
                  value={frontDelay}
                  onChange={(e) => setFrontDelay(Number(e.target.value))}
                />
              </label>

              <label style={{ display: "grid", gap: 6, marginBottom: 12 }}>
                <span style={{ fontWeight: 600 }}>
                  Mặt tiếng Việt: {Math.round(backDelay / 100) / 10}s
                </span>
                <input
                  type="range"
                  min={1000}
                  max={5000}
                  step={200}
                  value={backDelay}
                  onChange={(e) => setBackDelay(Number(e.target.value))}
                />
              </label>

              <div style={voiceInfoStyle}>
                <div><b>EN voice:</b> {enVoiceName}</div>
                <div style={{ marginTop: 4 }}><b>VI voice:</b> {viVoiceName}</div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                  marginTop: 10,
                }}
              >
                <button
                  onClick={() => speak("Xin chào, đây là giọng tiếng Việt.", "vi")}
                  style={smallButtonStyle}
                >
                  Test giọng Việt
                </button>
                <button
                  onClick={() => speak("Hello, this is the English voice.", "en")}
                  style={smallButtonStyle}
                >
                  Test giọng Anh
                </button>
              </div>
            </div>

            <div
              ref={flashcardRef}
              onClick={() => {
                clearAutoTimer();
                speechSynthesis.cancel();
                setFlashFlipped(!flashFlipped);
              }}
              style={{
                minHeight: 270,
                borderRadius: 28,
                padding: 28,
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                boxShadow: flashFlipped
                  ? "0 18px 40px rgba(14,165,233,0.18)"
                  : "0 18px 40px rgba(124,58,237,0.22)",
                background: flashFlipped
                  ? "linear-gradient(135deg, #ecfeff, #eff6ff)"
                  : "linear-gradient(135deg, #312e81, #7c3aed)",
                color: flashFlipped ? "#111827" : "white",
                transition: "all 0.25s ease",
              }}
            >
              {!flashFlipped ? (
                <>
                  <div style={{ opacity: 0.8, fontSize: 13, marginBottom: 10 }}>
                    English side
                  </div>
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 900,
                      lineHeight: 1.2,
                    }}
                  >
                    {current.word}
                  </div>
                  <div style={{ marginTop: 12, fontSize: 16, opacity: 0.9 }}>
                    {current.pos} • {current.ipa}
                  </div>
                </>
              ) : (
                <>
                  <div style={{ color: "#6b7280", fontSize: 13, marginBottom: 10 }}>
                    Nghĩa tiếng Việt
                  </div>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 900,
                      lineHeight: 1.3,
                    }}
                  >
                    {current.meaning}
                  </div>
                </>
              )}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 10,
                marginTop: 18,
              }}
            >
              <button onClick={prev} style={ghostButtonStyle}>← Prev</button>
              <button
                onClick={() => {
                  clearAutoTimer();
                  speechSynthesis.cancel();
                  setFlashFlipped(!flashFlipped);
                }}
                style={{
                  border: "none",
                  borderRadius: 18,
                  padding: "15px 16px",
                  background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                  color: "white",
                  fontWeight: 800,
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                Flip
              </button>
              <button onClick={next} style={ghostButtonStyle}>Next →</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const iconButtonStyle: React.CSSProperties = {
  width: 46,
  height: 46,
  borderRadius: 16,
  border: "1px solid #e5e7eb",
  background: "white",
  fontSize: 18,
  cursor: "pointer",
  boxShadow: "0 8px 18px rgba(15,23,42,0.08)",
};

const ghostButtonStyle: React.CSSProperties = {
  border: "1px solid #e5e7eb",
  borderRadius: 18,
  padding: "15px 16px",
  background: "white",
  color: "#374151",
  fontWeight: 800,
  fontSize: 16,
  cursor: "pointer",
};

const smallButtonStyle: React.CSSProperties = {
  border: "1px solid #dbe3f0",
  borderRadius: 14,
  padding: "10px 12px",
  background: "white",
  color: "#334155",
  fontWeight: 700,
  fontSize: 13,
  cursor: "pointer",
};

const voiceInfoStyle: React.CSSProperties = {
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  borderRadius: 14,
  padding: 12,
  fontSize: 12,
  color: "#475569",
  lineHeight: 1.5,
};

const statCardStyle: React.CSSProperties = {
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  borderRadius: 18,
  padding: 14,
};

const statLabelStyle: React.CSSProperties = {
  fontSize: 12,
  color: "#6b7280",
  marginBottom: 6,
};

const statValueStyle: React.CSSProperties = {
  fontSize: 24,
  fontWeight: 900,
  color: "#111827",
};