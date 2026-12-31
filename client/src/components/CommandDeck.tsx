import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { Activity, Bot, DatabaseZap, Gauge } from "lucide-react";

const modes = [
  { id: "agents", label: "Agents", icon: Bot, output: "LangGraph + CrewAI orchestration for specialist workers." },
  { id: "rag", label: "RAG", icon: DatabaseZap, output: "Hybrid retrieval with semantic chunks, FAISS, BM25, and re-ranking." },
  { id: "tuning", label: "Tuning", icon: Gauge, output: "QLoRA adaptation with memory-aware training loops and eval suites." },
] as const;

function CommandDeck() {
  const [mode, setMode] = useState<(typeof modes)[number]["id"]>("agents");
  const [intensity, setIntensity] = useState(68);
  const active = useMemo(() => modes.find((item) => item.id === mode) ?? modes[0], [mode]);
  const ActiveIcon = active.icon;
  function navigate(event: React.KeyboardEvent, index: number) {
    const targets: Record<string, number> = {
      ArrowRight: (index + 1) % modes.length,
      ArrowLeft: (index + modes.length - 1) % modes.length,
      Home: 0, End: modes.length - 1
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    const next = modes[targets[event.key]];
    setMode(next.id);
    document.getElementById("deck-" + next.id)?.focus();
  }

  return (
    <section className="command-section" aria-labelledby="command-title">
      <div className="section-heading">
        <p className="eyebrow">On-demand UI</p>
        <h2 id="command-title">Switch the AI system mode.</h2>
      </div>
      <div className="command-deck">
        <div className="mode-switcher" role="tablist" aria-label="AI system modes">
          {modes.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                aria-selected={mode === item.id}
                className={mode === item.id ? "is-active" : ""}
                key={item.id}
                onClick={() => setMode(item.id)}
                id={"deck-" + item.id}
                aria-controls="deck-details"
                tabIndex={mode === item.id ? 0 : -1}
                onKeyDown={event => navigate(event, index)}
                role="tab"
                type="button"
              >
                <Icon size={18} /> {item.label}
              </button>
            );
          })}
        </div>
        <div className="deck-output" id="deck-details" role="tabpanel" aria-labelledby={"deck-" + mode}>
          <ActiveIcon size={34} />
          <p>{active.output}</p>
          <label>
            Display intensity
            <input
              max="100"
              min="20"
              onChange={(event) => setIntensity(Number(event.target.value))}
              type="range"
              value={intensity}
            />
          </label>
          <div role="meter" aria-label="Display intensity" aria-valuenow={intensity} aria-valuemin={20} aria-valuemax={100} className="meter" style={{ "--meter": `${intensity}%` } as CSSProperties}>
            <span />
          </div>
          <strong>
            <Activity size={18} /> {intensity}% display intensity
          </strong>
        </div>
      </div>
    </section>
  );
}

export default CommandDeck;
