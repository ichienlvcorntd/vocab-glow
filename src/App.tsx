import { useEffect, useState } from "react";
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

  useEffect(() => {
    loadWords();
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

  const speak = (text: string) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.95;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  };

  const oxford = (w: string) =>
    `https://www.oxfordlearnersdictionaries.com/definition/english/${w
      .toLowerCase()
      .replace(/[()]/g, "")
      .replace(/ /g, "-")}`;

  const resetProgress = () => {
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
    setPracticeIndex((prev) => (prev + 1) % deck.words.length);
    setInput("");
    setShowAnswer(false);
    setFlashFlipped(false);
    setHasScoredCurrent(false);
  };

  const prev = () => {
    if (!deck) return;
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
                    <button onClick={() => speak(w.word)} style={iconButtonStyle}>🔊</button>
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
                <button onClick={() => speak(current.word)} style={iconButtonStyle}>🔊</button>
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
                <button onClick={() => speak(current.word)} style={iconButtonStyle}>🔊</button>
                <a href={oxford(current.word)} target="_blank" rel="noreferrer">
                  <button style={iconButtonStyle}>🔗</button>
                </a>
              </div>
            </div>

            <div
              onClick={() => setFlashFlipped(!flashFlipped)}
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
                    Tap to flip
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
                onClick={() => setFlashFlipped(!flashFlipped)}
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