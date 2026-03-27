import { useState } from "react";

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
  const [decks, setDecks] = useState<Deck[]>([
    {
      name: "201-250",
      words: [
        { word: "Be available", pos: "adj", ipa: "/əˈveɪləbl/", meaning: "có sẵn, có hiệu lực" },
        { word: "Self-aware", pos: "adj", ipa: "—", meaning: "tự chủ, tự nhận thức" },
        { word: "Coordination", pos: "n", ipa: "—", meaning: "sự điều phối, phối hợp, sự hợp tác" },
        { word: "Equipment", pos: "n", ipa: "/ɪˈkwɪpmənt/", meaning: "trang thiết bị" },
        { word: "Outdated", pos: "adj", ipa: "/ˌaʊtˈdeɪtɪd/", meaning: "lỗi thời, hết thời, cũ" },
        { word: "Appropriate", pos: "adj", ipa: "/əˈprəʊpriət/", meaning: "phù hợp" },
        { word: "Identify", pos: "v", ipa: "/aɪˈdentɪfaɪ/", meaning: "nhận diện, nhận dạng, nhận ra" },
        { word: "Policy", pos: "n", ipa: "/ˈpɒləsi/", meaning: "chính sách" },
        { word: "Would like to do sth", pos: "v", ipa: "—", meaning: "thích làm gì" },
        { word: "Attach", pos: "v", ipa: "/əˈtætʃ/", meaning: "đính kèm" },
        { word: "Innovation", pos: "n", ipa: "—", meaning: "sự đổi mới" },
        { word: "Reliant on sth", pos: "adj", ipa: "/rɪˈlaɪənt/", meaning: "phụ thuộc, tin nhiệm vào" },
        { word: "Established", pos: "adj", ipa: "/ɪˈstæblɪʃt/", meaning: "đã được xác minh, đã được thiết lập, được củng cố, có uy tín" },
        { word: "Appreciation", pos: "n", ipa: "—", meaning: "sự cảm kích" },
        { word: "Baggage", pos: "n", ipa: "/ˈbæɡɪdʒ/", meaning: "hành lý" },
        { word: "Appreciate", pos: "v", ipa: "/əˈpriːʃieɪt/", meaning: "cảm kích" },
        { word: "Compulsory", pos: "adj", ipa: "/kəmˈpʌlsəri/", meaning: "bắt buộc" },
        { word: "In detail", pos: "phr", ipa: "/ɪn dɪˈteɪl/", meaning: "một cách chi tiết" },
        { word: "Attendance", pos: "n", ipa: "—", meaning: "sự tham gia, sự có mặt, số người tham dự" },
        { word: "Reliance", pos: "n", ipa: "/rɪˈlaɪəns/", meaning: "sự phụ thuộc, sự nương tựa, sự tin cậy, sự tín nhiệm" },
        { word: "Free", pos: "adj", ipa: "/ˈfriː/", meaning: "miễn phí" },
        { word: "Luggage", pos: "n", ipa: "/ˈlʌɡɪdʒ/", meaning: "hành lý" },
        { word: "Meticulous", pos: "adj", ipa: "/məˈtɪkjələs/", meaning: "tỉ mỉ" },
        { word: "Coordinate", pos: "v", ipa: "/kəʊˈɔːdɪneɪt/", meaning: "phối hợp, điều phối" },
        { word: "Enthusiast", pos: "n", ipa: "/ɪnˈθjuːziæst/", meaning: "người nghiện, tín đồ" },
        { word: "Obligatory", pos: "adj", ipa: "/əˈblɪɡətəri/", meaning: "bắt buộc" },
        { word: "A piece of identification", pos: "n", ipa: "/ə piːs əv aɪˌdentɪfɪˈkeɪʃn/", meaning: "một mẫu giấy tờ tùy thân" },
        { word: "Secure", pos: "adj", ipa: "/sɪˈkjʊə(r)/", meaning: "an toàn, đảm bảo, chắc chắn, kiên cố" },
        { word: "Innovative", pos: "adj", ipa: "/ˈɪnəveɪtɪv/", meaning: "đột phá, sáng tạo, đổi mới, cách tân" },
        { word: "Outstanding service", pos: "n", ipa: "—", meaning: "dịch vụ nổi bật" },
        { word: "Relevant", pos: "adj", ipa: "/ˈreləvənt/", meaning: "phù hợp, liên quan" },
        { word: "Equip with", pos: "v", ipa: "/ɪˈkwɪp/", meaning: "trang bị với" },
        { word: "Detail", pos: "n", ipa: "/ˈdiːteɪl/", meaning: "chi tiết" },
        { word: "Shortage", pos: "n", ipa: "/ˈʃɔːtɪdʒ/", meaning: "sự thiếu hụt" },
        { word: "Deliberate", pos: "adj", ipa: "/dɪˈlɪbərət/", meaning: "cẩn thận" },
        { word: "Make provision", pos: "n", ipa: "—", meaning: "chuẩn bị đồ dự trữ" },
        { word: "Confidential", pos: "adj", ipa: "/ˌkɒnfɪˈdenʃl/", meaning: "bí mật, bảo mật" },
        { word: "As soon as (possible)", pos: "phr", ipa: "—", meaning: "ngay lập tức, càng sớm càng tốt" },
        { word: "Proper", pos: "adj", ipa: "/ˈprɒpə(r)/", meaning: "phù hợp" },
        { word: "Appliances", pos: "n", ipa: "—", meaning: "trang thiết bị, dụng cụ, phụ tùng" },
        { word: "Facilitate", pos: "v", ipa: "/fəˈsɪlɪteɪt/", meaning: "tạo điều kiện" },
        { word: "Bold", pos: "adj", ipa: "/bəʊld/", meaning: "dũng cảm, gan dạ, táo bạo" },
        { word: "Pave", pos: "v", ipa: "/peɪv/", meaning: "lát (gạch, đường)" },
        { word: "Enthusiastic", pos: "adj", ipa: "/ɪnˌθjuːziˈæstɪk/", meaning: "nhiệt tình" },
        { word: "Remarkable", pos: "adj", ipa: "/rɪˈmɑːkəbl/", meaning: "đáng chú ý, xuất sắc, phi thường" },
        { word: "Special", pos: "adj", ipa: "/ˈspeʃl/", meaning: "đặc biệt" },
        { word: "Keep secure/confidential", pos: "v", ipa: "—", meaning: "giữ an toàn, bí mật" },
        { word: "Appreciative of sb/sth", pos: "adj", ipa: "—", meaning: "cảm kích" },
        { word: "Entrust", pos: "v", ipa: "/ɪnˈtrʌst/", meaning: "ủy thác, giao phó" },
        { word: "Establish", pos: "v", ipa: "/ɪˈstæblɪʃ/", meaning: "thành lập, thiết lập, củng cố, làm vững chắc" },
        { word: "Thorough", pos: "adj", ipa: "/ˈθʌrə/", meaning: "tỉ mỉ, cẩn thận, kỹ lưỡng" },
        { word: "Additional fee", pos: "n", ipa: "—", meaning: "phí phụ thêm" },
        { word: "Collaborate", pos: "v", ipa: "/kəˈlæbəreɪt/", meaning: "hợp tác" },
        { word: "Complimentary", pos: "adj", ipa: "/ˌkɒmplɪˈmentri/", meaning: "miễn phí" },
        { word: "Detailed report", pos: "n", ipa: "—", meaning: "báo cáo chi tiết" },
        { word: "Reliable", pos: "adj", ipa: "/rɪˈlaɪəbl/", meaning: "đáng tin cậy" },
        { word: "Attend", pos: "v", ipa: "/əˈtend/", meaning: "tham gia, tham dự" },
        { word: "Provision", pos: "n", ipa: "/prəˈvɪʒn/", meaning: "điều khoản, đồ dự phòng, đồ dự trữ" },
        { word: "Would rather do sth", pos: "v", ipa: "—", meaning: "thà làm gì hơn" },
        { word: "Imperative", pos: "adj", ipa: "/ɪmˈperətɪv/", meaning: "cấp bách" },
        { word: "Cooperate", pos: "v", ipa: "/kəʊˈɒpəreɪt/", meaning: "hợp tác" },
        { word: "Mandatory", pos: "adj", ipa: "/ˈmændətəri/", meaning: "bắt buộc" },
        { word: "Cleaning service", pos: "n", ipa: "—", meaning: "dịch vụ lau dọn" },
        { word: "Be equipped with", pos: "adj", ipa: "—", meaning: "được trang bị với" },
        { word: "Identification", pos: "n", ipa: "/aɪˌdentɪfɪˈkeɪʃn/", meaning: "sự nhận diện, giấy tờ tùy thân" },
        { word: "Enclose", pos: "v", ipa: "/ɪnˈkləʊz/", meaning: "đính kèm" },
        { word: "As well as", pos: "conj", ipa: "—", meaning: "cũng như" },
        { word: "Pave the way for", pos: "v", ipa: "—", meaning: "chỉ đường dẫn lối cho" },
        { word: "Meet demand", pos: "v", ipa: "—", meaning: "đáp ứng nhu cầu" },
        { word: "Additional charge", pos: "n", ipa: "—", meaning: "phí phụ thêm" },
        { word: "Suitable", pos: "adj", ipa: "/ˈsuːtəbl/", meaning: "phù hợp" },
        { word: "Urgent", pos: "adj", ipa: "/ˈɜːdʒənt/", meaning: "khẩn cấp, khẩn thiết" },
        { word: "Careful", pos: "adj", ipa: "/ˈkeəfl/", meaning: "cẩn thận" },
        { word: "Rely on sth", pos: "v", ipa: "/rɪˈlaɪ/", meaning: "phụ thuộc, dựa dẫm vào" },
        { word: "Pertinent", pos: "adj", ipa: "/ˈpɜːtɪnənt/", meaning: "phù hợp, liên quan" },
        { word: "Exceptional", pos: "adj", ipa: "/ɪkˈsepʃənl/", meaning: "đặc biệt, ngoại lệ, khác thường" },
      ],
    },
  ]);

  const [deckIndex, setDeckIndex] = useState(0);
  const [tab, setTab] = useState("vocab");
  const [input, setInput] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [rawInput, setRawInput] = useState("");
  const [deckName, setDeckName] = useState("");
  const [flashFlipped, setFlashFlipped] = useState(false);

  const deck = decks[deckIndex];
  const current = deck.words[practiceIndex];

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

  const shuffle = () => {
    const shuffled = [...deck.words].sort(() => Math.random() - 0.5);
    const newDecks = [...decks];
    newDecks[deckIndex] = { ...deck, words: shuffled };
    setDecks(newDecks);
    setPracticeIndex(0);
    setInput("");
    setShowAnswer(false);
    setFlashFlipped(false);
  };

  const next = () => {
    setPracticeIndex((prev) => (prev + 1) % deck.words.length);
    setInput("");
    setShowAnswer(false);
    setFlashFlipped(false);
  };

  const prev = () => {
    setPracticeIndex((prev) => (prev - 1 + deck.words.length) % deck.words.length);
    setInput("");
    setShowAnswer(false);
    setFlashFlipped(false);
  };

  const check = () => setShowAnswer(true);

  const importDeck = () => {
    const lines = rawInput.split("\n").filter((l) => l.trim());
    const words = lines.map((line) => {
      const [word, pos, ipa, meaning] = line.split("\t");
      return { word, pos, ipa, meaning };
    });

    const filtered = words.filter((w) => w.word && w.meaning);

    if (filtered.length === 0) return;

    const newDeck = {
      name: deckName || `Deck ${decks.length + 1}`,
      words: filtered,
    };

    setDecks([...decks, newDeck]);
    setDeckIndex(decks.length);
    setTab("vocab");
    setRawInput("");
    setDeckName("");
    setPracticeIndex(0);
    setInput("");
    setShowAnswer(false);
    setFlashFlipped(false);
  };

  const isCorrect =
    showAnswer && input.trim().toLowerCase() === current.word.toLowerCase();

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
                setPracticeIndex(0);
                setInput("");
                setShowAnswer(false);
                setFlashFlipped(false);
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
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 8,
              marginTop: 16,
            }}
          >
            {[
              { key: "vocab", label: "📚 Vocabulary" },
              { key: "practice", label: "✍️ Practice" },
              { key: "flash", label: "🃏 Flashcard" },
              { key: "import", label: "➕ Import" },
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

        {tab === "practice" && (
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

        {tab === "flash" && (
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
                      fontSize: 32,
                      fontWeight: 900,
                      lineHeight: 1.25,
                    }}
                  >
                    {current.meaning}
                  </div>
                </>
              ) : (
                <>
                  <div style={{ color: "#6b7280", fontSize: 13, marginBottom: 10 }}>
                    Back side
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
                  <div style={{ marginTop: 12, fontSize: 16, color: "#4b5563" }}>
                    {current.pos} • {current.ipa}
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

        {tab === "import" && (
          <div
            style={{
              background: "rgba(255,255,255,0.9)",
              borderRadius: 28,
              padding: 22,
              boxShadow: "0 18px 40px rgba(15,23,42,0.08)",
              border: "1px solid rgba(255,255,255,0.8)",
            }}
          >
            <div style={{ fontSize: 30, fontWeight: 900, marginBottom: 8 }}>
              ➕ Import Deck
            </div>
            <div style={{ color: "#6b7280", marginBottom: 16, lineHeight: 1.5 }}>
              Paste list từ mới vào đây là app tự tạo deck riêng cho bạn.
            </div>

            <input
              placeholder="Tên deck, ví dụ: 251-300"
              value={deckName}
              onChange={(e) => setDeckName(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: 16,
                border: "1px solid #d1d5db",
                fontSize: 15,
                outline: "none",
                boxSizing: "border-box",
                marginBottom: 12,
              }}
            />

            <textarea
              placeholder={`word\tpos\tipa\tmeaning`}
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              style={{
                width: "100%",
                minHeight: 220,
                padding: 16,
                borderRadius: 18,
                border: "1px solid #d1d5db",
                fontSize: 14,
                outline: "none",
                boxSizing: "border-box",
                resize: "vertical",
              }}
            />

            <div
              style={{
                marginTop: 12,
                background: "#f9fafb",
                border: "1px dashed #d1d5db",
                padding: 14,
                borderRadius: 16,
                color: "#4b5563",
                fontSize: 13,
                lineHeight: 1.6,
              }}
            >
              Ví dụ:
              <br />
              Policy	n	/ˈpɒləsi/	chính sách
              <br />
              Attach	v	/əˈtætʃ/	đính kèm
            </div>

            <button
              onClick={importDeck}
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
              ➕ Tạo deck mới
            </button>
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