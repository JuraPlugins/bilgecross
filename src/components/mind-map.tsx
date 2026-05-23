"use client";

import { useMemo, useState } from "react";

import {
  clozeCards,
  comparisonSets,
  conceptCards,
  topicNodes,
  videoLessons,
  writtenPrompts,
} from "@/data/mindmap";

type StudyMode =
  | "mind-map"
  | "concept-cards"
  | "comparison"
  | "cloze"
  | "written"
  | "videos";

const defaultTopic = topicNodes[0];

export function MindMap() {
  const [mode, setMode] = useState<StudyMode>("mind-map");
  const [activeTopicId, setActiveTopicId] = useState(defaultTopic.id);
  const [activeSubtopicId, setActiveSubtopicId] = useState(
    defaultTopic.subtopics[0]?.id ?? "",
  );
  const [cardTopicFilter, setCardTopicFilter] = useState("all");
  const [cardQuery, setCardQuery] = useState("");
  const [activeCardId, setActiveCardId] = useState(conceptCards[0]?.id ?? "");
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [learnedCardIds, setLearnedCardIds] = useState<string[]>([]);

  const [activeComparisonId, setActiveComparisonId] = useState(
    comparisonSets[0]?.id ?? "",
  );
  const [comparisonQuizChoice, setComparisonQuizChoice] = useState<
    "left" | "right" | null
  >(null);

  const [activeClozeIndex, setActiveClozeIndex] = useState(0);
  const [selectedClozeOption, setSelectedClozeOption] = useState<string | null>(null);

  const [activeWrittenId, setActiveWrittenId] = useState(writtenPrompts[0]?.id ?? "");
  const [showIdealAnswer, setShowIdealAnswer] = useState(false);

  const [activeVideoId, setActiveVideoId] = useState(videoLessons[0]?.id ?? "");

  const activeTopic =
    topicNodes.find((topic) => topic.id === activeTopicId) ?? defaultTopic;
  const activeSubtopic =
    activeTopic.subtopics.find((subtopic) => subtopic.id === activeSubtopicId) ??
    activeTopic.subtopics[0];

  const filteredCards = useMemo(() => {
    const normalizedQuery = cardQuery.trim().toLowerCase();

    return conceptCards.filter((card) => {
      const matchesTopic =
        cardTopicFilter === "all" || card.topicId === cardTopicFilter;

      if (!matchesTopic) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return [
        card.topicCode,
        card.topicTitle,
        card.title,
        card.focus,
        card.summary,
        card.mnemonic,
        ...card.terms,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [cardQuery, cardTopicFilter]);

  const activeCard =
    filteredCards.find((card) => card.id === activeCardId) ?? filteredCards[0] ?? null;
  const activeCardIndex = activeCard
    ? filteredCards.findIndex((card) => card.id === activeCard.id)
    : -1;
  const learnedCount = filteredCards.filter((card) =>
    learnedCardIds.includes(card.id),
  ).length;

  const activeComparison =
    comparisonSets.find((item) => item.id === activeComparisonId) ??
    comparisonSets[0] ??
    null;

  const activeCloze = clozeCards[activeClozeIndex] ?? clozeCards[0] ?? null;

  const activeWritten =
    writtenPrompts.find((item) => item.id === activeWrittenId) ??
    writtenPrompts[0] ??
    null;

  const activeVideo =
    videoLessons.find((item) => item.id === activeVideoId) ?? videoLessons[0] ?? null;

  const handleTopicSelect = (topicId: string) => {
    const nextTopic = topicNodes.find((topic) => topic.id === topicId);

    if (!nextTopic) {
      return;
    }

    setActiveTopicId(nextTopic.id);
    setActiveSubtopicId(nextTopic.subtopics[0]?.id ?? "");
  };

  const goToCard = (direction: "prev" | "next") => {
    if (!filteredCards.length || activeCardIndex < 0) {
      return;
    }

    const nextIndex =
      direction === "next"
        ? (activeCardIndex + 1) % filteredCards.length
        : (activeCardIndex - 1 + filteredCards.length) % filteredCards.length;

    setActiveCardId(filteredCards[nextIndex].id);
    setIsCardFlipped(false);
  };

  const toggleLearned = (cardId: string) => {
    setLearnedCardIds((current) =>
      current.includes(cardId)
        ? current.filter((id) => id !== cardId)
        : [...current, cardId],
    );
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,#fff6dd_0%,#f4efe3_38%,#eadfcd_100%)] text-slate-900">
      <section className="mx-auto flex min-h-screen max-w-[1880px] flex-col gap-8 px-4 py-6 md:px-8 md:py-8 xl:px-10 xl:py-10">
        <header className="glass-panel relative overflow-hidden rounded-[36px] border border-white/65 px-5 py-6 shadow-[0_30px_80px_rgba(78,55,22,0.12)] md:px-8 md:py-8 xl:px-10 xl:py-10">
          <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(135deg,rgba(255,255,255,0.76),rgba(255,255,255,0))]" />

          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
              <div className="max-w-4xl">
                <p className="eyebrow">Cross-Cultural Psychology Final Hub</p>
                <h1 className="mt-2 max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-slate-900 md:text-6xl">
                  Kavrami kartta ogren, iliskiyi haritada gor.
                </h1>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-700 md:text-base">
                  Bu merkezde zihin haritasi, kavram kartlari, karsilastirma, bosluk
                  doldurma, yazili cevap ve video tekrarini tek yerde topladik.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                <div className="stat-chip">
                  <span>{topicNodes.length}</span>
                  <p>Ana tema</p>
                </div>
                <div className="stat-chip">
                  <span>{clozeCards.length}</span>
                  <p>Sinav karti</p>
                </div>
                <div className="stat-chip col-span-2 md:col-span-1">
                  <span>6 Mod</span>
                  <p>Tekrar sistemi</p>
                </div>
              </div>
            </div>

            <ModeSwitch mode={mode} onChange={setMode} />
          </div>
        </header>

        {mode === "mind-map" ? (
          <div className="grid gap-6">
            <MindMapStage
              activeTopic={activeTopic}
              onTopicSelect={handleTopicSelect}
            />
            <MindMapDetails
              activeSubtopic={activeSubtopic}
              activeSubtopicId={activeSubtopicId}
              activeTopic={activeTopic}
              onSubtopicSelect={setActiveSubtopicId}
            />
          </div>
        ) : null}

        {mode === "concept-cards" ? (
          <div className="grid gap-6">
            <ConceptCardsStage
              activeCard={activeCard}
              activeCardIndex={activeCardIndex}
              cardQuery={cardQuery}
              cardTopicFilter={cardTopicFilter}
              filteredCards={filteredCards}
              isCardFlipped={isCardFlipped}
              learnedCount={learnedCount}
              learnedCardIds={learnedCardIds}
              onCardQueryChange={setCardQuery}
              onCardTopicFilterChange={setCardTopicFilter}
              onFlip={() => setIsCardFlipped((current) => !current)}
              onGoNext={() => goToCard("next")}
              onGoPrev={() => goToCard("prev")}
              onToggleLearned={toggleLearned}
            />
            <ConceptCardsGuide />
          </div>
        ) : null}

        {mode === "comparison" ? (
          <div className="grid gap-6">
            <ComparisonStage
              activeComparison={activeComparison}
              activeComparisonId={activeComparisonId}
              onSelectComparison={setActiveComparisonId}
              comparisonQuizChoice={comparisonQuizChoice}
              onComparisonQuizChoice={setComparisonQuizChoice}
            />
            <ComparisonGuide />
          </div>
        ) : null}

        {mode === "cloze" ? (
          <div className="grid gap-6">
            <ClozeStage
              activeCloze={activeCloze}
              activeIndex={activeClozeIndex}
              totalCount={clozeCards.length}
              selectedOption={selectedClozeOption}
              onSelectOption={setSelectedClozeOption}
              onNext={() => {
                setActiveClozeIndex((current) => (current + 1) % clozeCards.length);
                setSelectedClozeOption(null);
              }}
            />
            <ClozeGuide />
          </div>
        ) : null}

        {mode === "written" ? (
          <div className="grid gap-6">
            <WrittenStage
              activeWritten={activeWritten}
              activeWrittenId={activeWrittenId}
              onSelectWritten={(id) => {
                setActiveWrittenId(id);
                setShowIdealAnswer(false);
              }}
              showIdealAnswer={showIdealAnswer}
              onToggleIdealAnswer={() => setShowIdealAnswer((current) => !current)}
            />
            <WrittenGuide />
          </div>
        ) : null}

        {mode === "videos" ? (
          <div className="grid gap-6">
            <VideosStage
              activeVideo={activeVideo}
              activeVideoId={activeVideoId}
              onSelectVideo={setActiveVideoId}
            />
            <VideosGuide />
          </div>
        ) : null}
      </section>
    </main>
  );
}

function getCompactSummary(summary: string) {
  return summary.split(". ")[0]?.trim() ?? summary.trim();
}

function getKeywordLead(terms: string[]) {
  return terms.slice(0, 4).join(" • ");
}

function ModeSwitch({
  mode,
  onChange,
}: {
  mode: StudyMode;
  onChange: (mode: StudyMode) => void;
}) {
  const modes: Array<{ id: StudyMode; label: string }> = [
    { id: "mind-map", label: "Zihin Haritasi" },
    { id: "concept-cards", label: "Kavram Kartlari" },
    { id: "comparison", label: "Karsilastirma" },
    { id: "cloze", label: "Bosluk Doldurma" },
    { id: "written", label: "Yazili Cevap" },
    { id: "videos", label: "Videolar" },
  ];

  return (
    <div className="inline-flex w-full flex-wrap rounded-[28px] border border-[#d7c4a4] bg-white/80 p-1.5 shadow-[0_12px_30px_rgba(88,63,30,0.08)]">
      {modes.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onChange(item.id)}
          className={`mode-switch-button ${mode === item.id ? "mode-switch-button-active" : ""}`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function MindMapStage({
  activeTopic,
  onTopicSelect,
}: {
  activeTopic: (typeof topicNodes)[number];
  onTopicSelect: (topicId: string) => void;
}) {
  return (
    <div className="glass-panel relative min-h-[760px] rounded-[34px] border border-white/70 p-5 shadow-[0_24px_70px_rgba(79,57,28,0.10)] md:p-7 xl:p-8">
      <div className="absolute inset-0 rounded-[34px] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.42)_0,rgba(255,255,255,0)_64%)]" />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {topicNodes.map((topic) => (
          <line
            key={topic.id}
            x1="50"
            y1="50"
            x2={topic.orbit.left.replace("%", "")}
            y2={topic.orbit.top.replace("%", "")}
            stroke="rgba(115, 94, 60, 0.24)"
            strokeWidth="0.35"
            strokeDasharray="1.6 1.6"
          />
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 flex h-48 w-48 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/70 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.95),rgba(232,217,191,0.96))] text-center shadow-[0_25px_45px_rgba(82,61,34,0.18)] md:h-60 md:w-60">
        <div className="mb-2 rounded-full border border-[#c7b594] px-4 py-1 text-[11px] uppercase tracking-[0.28em] text-[#6d5232]">
          Study Core
        </div>
        <h2 className="max-w-[11rem] text-xl font-semibold tracking-[-0.03em] text-slate-900 md:text-2xl">
          Final Mind Map
        </h2>
        <p className="mt-2 max-w-[10rem] text-xs leading-5 text-slate-600 md:text-sm">
          Iliskileri dolas, ayrintilari asagida ac.
        </p>
      </div>

      {topicNodes.map((topic) => {
        const isActive = topic.id === activeTopic.id;

        return (
          <button
            key={topic.id}
            type="button"
            onClick={() => onTopicSelect(topic.id)}
            className={`topic-node ${isActive ? "topic-node-active" : ""}`}
            style={{
              top: topic.orbit.top,
              left: topic.orbit.left,
              borderColor: isActive ? topic.accent : "rgba(124, 98, 55, 0.18)",
              boxShadow: isActive
                ? `0 0 0 1px ${topic.accent}, 0 24px 60px ${topic.glow}`
                : "0 15px 30px rgba(99, 72, 36, 0.12)",
            }}
          >
            <span className="topic-node-code" style={{ backgroundColor: topic.accent }}>
              {topic.code}
            </span>
            <strong>{topic.title}</strong>
            <small>{topic.subtopics.length} alt baslik</small>
          </button>
        );
      })}
    </div>
  );
}

function MindMapDetails({
  activeSubtopic,
  activeSubtopicId,
  activeTopic,
  onSubtopicSelect,
}: {
  activeSubtopic: (typeof defaultTopic.subtopics)[number] | undefined;
  activeSubtopicId: string;
  activeTopic: (typeof topicNodes)[number];
  onSubtopicSelect: (subtopicId: string) => void;
}) {
  return (
    <div className="glass-panel rounded-[34px] border border-white/70 p-5 shadow-[0_24px_70px_rgba(79,57,28,0.10)] md:p-7 xl:p-8">
      <div
        className="rounded-[28px] border px-5 py-5 md:px-6 md:py-6"
        style={{
          borderColor: `${activeTopic.accent}44`,
          background: `linear-gradient(145deg, ${activeTopic.glow}, rgba(255,255,255,0.92))`,
        }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-lg font-semibold text-white"
            style={{ backgroundColor: activeTopic.accent }}
          >
            {activeTopic.code}
          </span>
          <div>
            <p className="eyebrow">Topic Overview</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-slate-900">
              {activeTopic.title}
            </h2>
          </div>
        </div>

        <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-700">
          {activeTopic.overview}
        </p>
      </div>

      <div className="mt-6">
        <p className="eyebrow">Alt Basliklar</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {activeTopic.subtopics.map((subtopic) => {
            const isActive = subtopic.id === activeSubtopicId;

            return (
              <button
                key={subtopic.id}
                type="button"
                onClick={() => onSubtopicSelect(subtopic.id)}
                className={`subtopic-pill ${isActive ? "subtopic-pill-active" : ""}`}
                style={{
                  borderColor: isActive ? activeTopic.accent : "rgba(122, 96, 56, 0.16)",
                  backgroundColor: isActive
                    ? `${activeTopic.accent}18`
                    : "rgba(255,255,255,0.78)",
                }}
              >
                {subtopic.title}
              </button>
            );
          })}
        </div>
      </div>

      {activeSubtopic ? (
        <div className="mt-6">
          <div className="rounded-[28px] border border-[#dccbb0] bg-white/82 p-5 shadow-[0_14px_34px_rgba(92,69,36,0.08)] md:p-6 xl:p-7">
            <p className="eyebrow">Detay Karti</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-slate-900">
              {activeSubtopic.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-600">
              {activeSubtopic.focus}
            </p>

            <div className="mt-5 grid gap-4">
              <section className="detail-block">
                <h4>Tanim Ozeti</h4>
                <p>{activeSubtopic.summary}</p>
              </section>
              <section className="detail-block">
                <h4>Key Terms</h4>
                <div className="flex flex-wrap gap-2">
                  {activeSubtopic.terms.map((term) => (
                    <span key={term} className="term-chip">
                      {term}
                    </span>
                  ))}
                </div>
              </section>
              <section className="detail-block">
                <h4>Ornek Sorular</h4>
                <ol className="space-y-2 text-sm leading-7 text-slate-700">
                  {activeSubtopic.sampleQuestions.map((question, index) => (
                    <li key={question}>
                      {index + 1}. {question}
                    </li>
                  ))}
                </ol>
              </section>
              <section className="detail-block memory-block">
                <h4>Hafiza Kodlamasi</h4>
                <p>{activeSubtopic.mnemonic}</p>
              </section>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ConceptCardsStage({
  activeCard,
  activeCardIndex,
  cardQuery,
  cardTopicFilter,
  filteredCards,
  isCardFlipped,
  learnedCount,
  learnedCardIds,
  onCardQueryChange,
  onCardTopicFilterChange,
  onFlip,
  onGoNext,
  onGoPrev,
  onToggleLearned,
}: {
  activeCard: (typeof conceptCards)[number] | null;
  activeCardIndex: number;
  cardQuery: string;
  cardTopicFilter: string;
  filteredCards: typeof conceptCards;
  isCardFlipped: boolean;
  learnedCount: number;
  learnedCardIds: string[];
  onCardQueryChange: (value: string) => void;
  onCardTopicFilterChange: (value: string) => void;
  onFlip: () => void;
  onGoNext: () => void;
  onGoPrev: () => void;
  onToggleLearned: (cardId: string) => void;
}) {
  const filteredCardsCount = filteredCards.length;

  return (
    <div className="glass-panel rounded-[34px] border border-white/70 p-5 shadow-[0_24px_70px_rgba(79,57,28,0.10)] md:p-7 xl:p-8">
      <div className="grid gap-5 2xl:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)]">
        <section className="rounded-[30px] border border-[#dfceb3] bg-white/84 p-5 shadow-[0_15px_35px_rgba(98,73,37,0.08)] md:p-6 xl:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Kavram Kartlari</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-slate-900">
                Karti cevir, kavrami icsellestir.
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="stat-chip min-w-0">
                <span>{filteredCardsCount}</span>
                <p>Filtrelenmis kart</p>
              </div>
              <div className="stat-chip min-w-0">
                <span>{learnedCount}</span>
                <p>Ogrenildi</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-3 lg:grid-cols-[minmax(0,1fr)_240px]">
            <label className="concept-filter-block">
              <span className="concept-filter-label">Ara</span>
              <input
                value={cardQuery}
                onChange={(event) => onCardQueryChange(event.target.value)}
                className="concept-input"
                placeholder="Kavram, terim veya konu ara"
              />
            </label>
            <label className="concept-filter-block">
              <span className="concept-filter-label">Konu filtresi</span>
              <select
                value={cardTopicFilter}
                onChange={(event) => onCardTopicFilterChange(event.target.value)}
                className="concept-input"
              >
                <option value="all">Tum konular</option>
                {topicNodes.map((topic) => (
                  <option key={topic.id} value={topic.id}>
                    {topic.code}. {topic.title}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {activeCard ? (
            <>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onFlip}
                  className={`concept-card-shell ${isCardFlipped ? "is-flipped" : ""}`}
                >
                  <div className="concept-card-face concept-card-front">
                    <div className="concept-card-topline">
                      <span
                        className="concept-card-code"
                        style={{ backgroundColor: activeCard.topicAccent }}
                      >
                        {activeCard.topicCode}
                      </span>
                      <span className="concept-card-topic">{activeCard.topicTitle}</span>
                    </div>
                    <div className="mt-8">
                      <p className="eyebrow">On Yuz</p>
                      <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-900 md:text-4xl">
                        {activeCard.title}
                      </h3>
                      <p className="mt-4 max-w-xl text-base leading-8 text-slate-700">
                        {activeCard.focus}
                      </p>
                      <div className="mt-6 rounded-[22px] border border-[#ead9bf] bg-white/80 p-4 text-left">
                        <p className="concept-mini-label">Anahtar kelimeler</p>
                        <p className="mt-2 text-sm font-semibold leading-7 text-slate-800">
                          {getKeywordLead(activeCard.terms)}
                        </p>
                      </div>
                    </div>
                    <div className="concept-card-footer">
                      <span>Karti cevir</span>
                      <span>
                        {activeCardIndex + 1} / {filteredCardsCount}
                      </span>
                    </div>
                  </div>

                  <div className="concept-card-face concept-card-back">
                    <div className="concept-card-topline">
                      <span
                        className="concept-card-code"
                        style={{ backgroundColor: activeCard.topicAccent }}
                      >
                        {activeCard.topicCode}
                      </span>
                      <span className="concept-card-topic">Bilgi Yuzu</span>
                    </div>
                    <div className="mt-5 grid gap-4 text-left">
                      <section className="detail-block">
                        <h4>Kisa Tanim</h4>
                        <p>{getCompactSummary(activeCard.summary)}</p>
                      </section>
                      <section className="detail-block">
                        <h4>Kavram Mantigi</h4>
                        <p>{activeCard.focus}</p>
                      </section>
                      <section className="detail-block memory-block">
                        <h4>Cagrisim Kodu</h4>
                        <p>{activeCard.mnemonic}</p>
                      </section>
                    </div>
                  </div>
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button type="button" onClick={onGoPrev} className="study-action-button">
                  Onceki kart
                </button>
                <button
                  type="button"
                  onClick={onFlip}
                  className="study-action-button study-action-primary"
                >
                  {isCardFlipped ? "On yuze don" : "Arka yuzu ac"}
                </button>
                <button type="button" onClick={onGoNext} className="study-action-button">
                  Sonraki kart
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLearned(activeCard.id)}
                  className="study-action-button"
                >
                  {learnedCardIds.includes(activeCard.id)
                    ? "Ogrenildi isaretini kaldir"
                    : "Ogrenildi olarak isaretle"}
                </button>
              </div>
            </>
          ) : null}
        </section>

        <section className="rounded-[30px] border border-[#dfceb3] bg-white/80 p-5 shadow-[0_15px_35px_rgba(98,73,37,0.08)] md:p-6 xl:p-7">
          {activeCard ? (
            <div className="grid gap-4 xl:grid-cols-2">
              <div className="rounded-[24px] border border-[#ead9bf] bg-[#fffaf1] p-5 xl:col-span-2">
                <p className="eyebrow">Anahtar Kelimeler</p>
                <div className="mt-3 grid gap-2 md:grid-cols-2">
                  {activeCard.terms.map((term, index) => (
                    <div key={term} className="keyword-row">
                      <span className="keyword-index">{index + 1}</span>
                      <span className="keyword-text">{term}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[24px] border border-[#ead9bf] bg-white/75 p-5">
                <p className="eyebrow">Hizli Test</p>
                <ol className="mt-3 space-y-2 text-sm leading-7 text-slate-700">
                  {activeCard.sampleQuestions.map((question, index) => (
                    <li key={question}>
                      {index + 1}. {question}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-[24px] border border-[#ead9bf] bg-white/75 p-5">
                <p className="eyebrow">1 Cumlede Kavram</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {getCompactSummary(activeCard.summary)}
                </p>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

function ConceptCardsGuide() {
  return (
    <GuideGrid
      items={[
        "Konu filtresi sec, karti ac ve arka yuzu cevir.",
        "Anahtar kelime, soru ve hafiza kodunu birlikte tekrar et.",
      ]}
    />
  );
}

function ComparisonStage({
  activeComparison,
  activeComparisonId,
  onSelectComparison,
  comparisonQuizChoice,
  onComparisonQuizChoice,
}: {
  activeComparison: (typeof comparisonSets)[number] | null;
  activeComparisonId: string;
  onSelectComparison: (comparisonId: string) => void;
  comparisonQuizChoice: "left" | "right" | null;
  onComparisonQuizChoice: (choice: "left" | "right" | null) => void;
}) {
  if (!activeComparison) {
    return null;
  }

  return (
    <div className="glass-panel rounded-[34px] border border-white/70 p-5 shadow-[0_24px_70px_rgba(79,57,28,0.10)] md:p-7 xl:p-8">
      <div className="grid gap-5 2xl:grid-cols-[320px_minmax(0,1fr)]">
        <section className="rounded-[30px] border border-[#dfceb3] bg-white/84 p-5 shadow-[0_15px_35px_rgba(98,73,37,0.08)]">
          <p className="eyebrow">Karsilastirma Listesi</p>
          <div className="mt-5 grid gap-2">
            {comparisonSets.map((item) => {
              const isActive = item.id === activeComparisonId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectComparison(item.id);
                    onComparisonQuizChoice(null);
                  }}
                  className={`concept-list-item ${isActive ? "concept-list-item-active" : ""}`}
                  style={{
                    borderColor: isActive
                      ? item.topicAccent
                      : "rgba(161, 133, 92, 0.18)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="concept-list-code"
                      style={{ backgroundColor: item.topicAccent }}
                    >
                      {item.topicCode}
                    </span>
                    <div className="text-left">
                      <strong>{item.title}</strong>
                      <small>{item.topicTitle}</small>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-[30px] border border-[#dfceb3] bg-white/80 p-5 shadow-[0_15px_35px_rgba(98,73,37,0.08)] md:p-6 xl:p-7">
          <p className="eyebrow">Karsilastirma Modu</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-slate-900">
            {activeComparison.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            {activeComparison.bridge}
          </p>

          <div className="mt-6 grid gap-4 xl:grid-cols-2">
            <ComparisonColumn
              accent={activeComparison.topicAccent}
              label={activeComparison.left.label}
              gist={activeComparison.left.gist}
              keywords={activeComparison.left.keywords}
            />
            <ComparisonColumn
              accent={activeComparison.topicAccent}
              label={activeComparison.right.label}
              gist={activeComparison.right.gist}
              keywords={activeComparison.right.keywords}
            />
          </div>

          <div className="mt-5 rounded-[26px] border border-[#dfceb3] bg-[#fffaf4] p-5">
            <p className="eyebrow">Mini Quiz</p>
            <p className="mt-2 text-base leading-8 text-slate-800">
              {activeComparison.right.gist}
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <button
                type="button"
                onClick={() => onComparisonQuizChoice("left")}
                className={`study-action-button ${comparisonQuizChoice === "left" ? "study-action-primary" : ""}`}
              >
                {activeComparison.left.label}
              </button>
              <button
                type="button"
                onClick={() => onComparisonQuizChoice("right")}
                className={`study-action-button ${comparisonQuizChoice === "right" ? "study-action-primary" : ""}`}
              >
                {activeComparison.right.label}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ComparisonColumn({
  accent,
  label,
  gist,
  keywords,
}: {
  accent: string;
  label: string;
  gist: string;
  keywords: string[];
}) {
  return (
    <section className="rounded-[26px] border border-[#e1d2ba] bg-[#fffaf1] p-5">
      <div className="flex items-center gap-3">
        <span
          className="inline-flex h-10 min-w-10 items-center justify-center rounded-2xl px-3 text-sm font-semibold text-white"
          style={{ backgroundColor: accent }}
        >
          VS
        </span>
        <h3 className="text-xl font-semibold tracking-[-0.03em] text-slate-900">
          {label}
        </h3>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-700">{gist}</p>
      <div className="mt-4 grid gap-2">
        {keywords.map((keyword, index) => (
          <div key={keyword} className="keyword-row">
            <span className="keyword-index">{index + 1}</span>
            <span className="keyword-text">{keyword}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ComparisonGuide() {
  return (
    <GuideGrid
      items={[
        "Benzer kavramlari yan yana ayir ve farkin ozunu sesli anlat.",
        "Norm, request ve authority gibi ayristirici ipuclarina odaklan.",
      ]}
    />
  );
}

function ClozeStage({
  activeCloze,
  activeIndex,
  totalCount,
  selectedOption,
  onSelectOption,
  onNext,
}: {
  activeCloze: (typeof clozeCards)[number] | null;
  activeIndex: number;
  totalCount: number;
  selectedOption: string | null;
  onSelectOption: (option: string) => void;
  onNext: () => void;
}) {
  const shuffledOptions = useMemo(() => {
    if (!activeCloze) {
      return [];
    }

    const seed = activeCloze.id
      .split("")
      .reduce((total, char, index) => total + char.charCodeAt(0) * (index + 1), 0);

    return [...activeCloze.options].sort((left, right) => {
      const leftScore =
        left
          .split("")
          .reduce((total, char, index) => total + char.charCodeAt(0) * (index + 3), 0) +
        seed;
      const rightScore =
        right
          .split("")
          .reduce((total, char, index) => total + char.charCodeAt(0) * (index + 3), 0) +
        seed;

      return leftScore - rightScore;
    });
  }, [activeCloze]);

  if (!activeCloze) {
    return null;
  }

  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === activeCloze.answer;

  return (
    <div className="glass-panel rounded-[34px] border border-white/70 p-5 shadow-[0_24px_70px_rgba(79,57,28,0.10)] md:p-7 xl:p-8">
      <div className="rounded-[30px] border border-[#dfceb3] bg-white/80 p-5 shadow-[0_15px_35px_rgba(98,73,37,0.08)] md:p-6 xl:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="eyebrow">Bosluk Doldurma</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-slate-900">
              Sinav formatinda aktif tekrar
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="stat-chip min-w-0">
              <span>{activeIndex + 1}</span>
              <p>Mevcut kart</p>
            </div>
            <div className="stat-chip min-w-0">
              <span>{totalCount}</span>
              <p>Toplam kart</p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-[28px] border border-[#e5d4b9] bg-[linear-gradient(180deg,rgba(255,251,243,0.96),rgba(247,241,232,0.96))] p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="concept-card-code"
              style={{ backgroundColor: activeCloze.topicAccent }}
            >
              {activeCloze.topicCode}
            </span>
            <span className="concept-card-topic">{activeCloze.topicTitle}</span>
          </div>

          <p className="mt-6 text-2xl font-semibold leading-10 tracking-[-0.03em] text-slate-900 md:text-3xl md:leading-[3.2rem]">
            {activeCloze.prompt}
          </p>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {shuffledOptions.map((option) => {
              const isSelected = selectedOption === option;
              const shouldRevealCorrect = isAnswered && option === activeCloze.answer;
              const isWrongSelected = isAnswered && isSelected && option !== activeCloze.answer;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    if (!isAnswered) {
                      onSelectOption(option);
                    }
                  }}
                  className="study-action-button min-h-[72px] rounded-[22px] px-5 py-4 text-left text-base"
                  style={{
                    backgroundColor: shouldRevealCorrect
                      ? "#223047"
                      : isWrongSelected
                        ? "#fff0ea"
                        : isSelected
                          ? "#fff8ec"
                          : "rgba(255,255,255,0.85)",
                    borderColor: shouldRevealCorrect
                      ? "#223047"
                      : isWrongSelected
                        ? "rgba(220, 90, 60, 0.32)"
                        : "rgba(138, 111, 73, 0.24)",
                    color: shouldRevealCorrect ? "#fff8ee" : "#2a3550",
                  }}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="mt-5 detail-block">
            <h4>Ipucu</h4>
            <p>{activeCloze.hint}</p>
          </div>

          {isAnswered ? (
            <div className="mt-5 rounded-[22px] border p-4">
              <p className="concept-mini-label">{isCorrect ? "Dogru" : "Tekrar Bak"}</p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                {activeCloze.explanation}
              </p>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={onNext}
                  className="study-action-button study-action-primary"
                >
                  Sonraki kart
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function ClozeGuide() {
  return (
    <GuideGrid
      items={[
        "Boslugu once zihninden tamamla, sonra siklardan sec.",
        "Yanlis yaptigin kavrami aciklamasiyla birlikte tekrar et.",
      ]}
    />
  );
}

function WrittenStage({
  activeWritten,
  activeWrittenId,
  onSelectWritten,
  showIdealAnswer,
  onToggleIdealAnswer,
}: {
  activeWritten: (typeof writtenPrompts)[number] | null;
  activeWrittenId: string;
  onSelectWritten: (id: string) => void;
  showIdealAnswer: boolean;
  onToggleIdealAnswer: () => void;
}) {
  if (!activeWritten) {
    return null;
  }

  return (
    <div className="glass-panel rounded-[34px] border border-white/70 p-5 shadow-[0_24px_70px_rgba(79,57,28,0.10)] md:p-7 xl:p-8">
      <div className="grid gap-5 2xl:grid-cols-[320px_minmax(0,1fr)]">
        <section className="rounded-[30px] border border-[#dfceb3] bg-white/84 p-5 shadow-[0_15px_35px_rgba(98,73,37,0.08)]">
          <p className="eyebrow">Yazili Soru Listesi</p>
          <div className="mt-5 grid gap-2">
            {writtenPrompts.map((item) => {
              const isActive = item.id === activeWrittenId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectWritten(item.id)}
                  className={`concept-list-item ${isActive ? "concept-list-item-active" : ""}`}
                  style={{
                    borderColor: isActive
                      ? item.topicAccent
                      : "rgba(161, 133, 92, 0.18)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="concept-list-code"
                      style={{ backgroundColor: item.topicAccent }}
                    >
                      {item.topicCode}
                    </span>
                    <div className="text-left">
                      <strong>{item.topicTitle}</strong>
                      <small>Mini yazili cevap</small>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-[30px] border border-[#dfceb3] bg-white/80 p-5 shadow-[0_15px_35px_rgba(98,73,37,0.08)] md:p-6 xl:p-7">
          <p className="eyebrow">Mini Yazili Cevap</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-slate-900">
            Gercek sinav gibi kisa cevap ver
          </h2>
          <div className="mt-6 rounded-[26px] border border-[#e5d4b9] bg-[#fffaf4] p-5">
            <p className="text-lg leading-8 text-slate-900">{activeWritten.prompt}</p>
          </div>
          <div className="mt-5 detail-block">
            <h4>Cevabinda Olsun</h4>
            <ul className="space-y-2 text-sm leading-7 text-slate-700">
              {activeWritten.checklist.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={onToggleIdealAnswer}
              className="study-action-button study-action-primary"
            >
              {showIdealAnswer ? "Ideal cevabi gizle" : "Ideal cevabi goster"}
            </button>
          </div>
          {showIdealAnswer ? (
            <div className="mt-5 detail-block memory-block">
              <h4>Ideal Cevap Iskeleti</h4>
              <p>{activeWritten.idealAnswer}</p>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

function WrittenGuide() {
  return (
    <GuideGrid
      items={[
        "Soruyu once kendi cumlelerinle 3-4 cumlede cevaplamaya calis.",
        "Sonra checklist ve ideal cevap ile kendini kontrol et.",
      ]}
    />
  );
}

function VideosStage({
  activeVideo,
  activeVideoId,
  onSelectVideo,
}: {
  activeVideo: (typeof videoLessons)[number] | null;
  activeVideoId: string;
  onSelectVideo: (id: string) => void;
}) {
  if (!activeVideo) {
    return null;
  }

  return (
    <div className="glass-panel rounded-[34px] border border-white/70 p-5 shadow-[0_24px_70px_rgba(79,57,28,0.10)] md:p-7 xl:p-8">
      <div className="grid gap-5 2xl:grid-cols-[320px_minmax(0,1fr)]">
        <section className="rounded-[30px] border border-[#dfceb3] bg-white/84 p-5 shadow-[0_15px_35px_rgba(98,73,37,0.08)]">
          <p className="eyebrow">Video Listesi</p>
          <div className="mt-5 grid gap-2">
            {videoLessons.map((video) => {
              const isActive = video.id === activeVideoId;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => onSelectVideo(video.id)}
                  className={`concept-list-item ${isActive ? "concept-list-item-active" : ""}`}
                >
                  <div className="text-left">
                    <strong>
                      {video.topicCode}. {video.title}
                    </strong>
                    <small>{video.focus}</small>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-[30px] border border-[#dfceb3] bg-white/80 p-5 shadow-[0_15px_35px_rgba(98,73,37,0.08)] md:p-6 xl:p-7">
          <p className="eyebrow">Video Dersi</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-slate-900">
            {activeVideo.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">{activeVideo.focus}</p>
          <div className="mt-6 overflow-hidden rounded-[26px] border border-[#dfceb3] bg-black shadow-[0_18px_40px_rgba(34,22,10,0.18)]">
            <video
              key={activeVideo.id}
              controls
              preload="metadata"
              className="h-full w-full"
              src={activeVideo.src}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function VideosGuide() {
  return (
    <GuideGrid
      items={[
        "Videoyu ilgili konu modundan once ya da sonra acip baglanti kur.",
        "Izlerken 3 ana kavram not et; sonra bosluk doldurma veya yazili modda geri cagir.",
      ]}
    />
  );
}

function GuideGrid({ items }: { items: string[] }) {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {items.map((item, index) => (
        <div
          key={item}
          className="glass-panel rounded-[24px] border border-white/70 p-5 shadow-[0_18px_40px_rgba(79,57,28,0.08)]"
        >
          <p className="eyebrow">Not {index + 1}</p>
          <p className="mt-3 text-sm leading-7 text-slate-700">{item}</p>
        </div>
      ))}
    </div>
  );
}
