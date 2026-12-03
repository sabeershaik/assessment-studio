import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCurriculum } from "../../api/assessmentApi";
import CurriculumSkeleton from "./CurriculumSkeleton";
import TopicAccordionCard from "./TopicAccordionCard";

export default function CourseCurriculum() {
  // All topics collapsed initially
  const [openTopics, setOpenTopics] = useState({});
  const [completedSubs, setCompletedSubs] = useState({});

  const {
    data: sections = [],
    isPending,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["curriculum"],
    queryFn: () => getCurriculum(),
    retry: false,
  });

  // Independent toggle per topic
  const toggleTopic = (topicKey) => {
    setOpenTopics((prev) => ({
      ...prev,
      [topicKey]: !prev[topicKey],
    }));
  };

  const toggleSub = (subKey) => {
    setCompletedSubs((prev) => ({
      ...prev,
      [subKey]: !prev[subKey],
    }));
  };

  // Single button to expand all or collapse all topics in a track
  const toggleAllInSection = (sectionName, topics) => {
    const allExpanded = topics.every((t) =>
      Boolean(openTopics[`${sectionName}-${t.name}`])
    );

    setOpenTopics((prev) => {
      const next = { ...prev };
      topics.forEach((t) => {
        const key = `${sectionName}-${t.name}`;
        if (allExpanded) {
          delete next[key];
        } else {
          next[key] = true;
        }
      });
      return next;
    });
  };

  if (isPending) {
    return <CurriculumSkeleton />;
  }

  const allTopics = sections.flatMap((s) => s.topics || []);
  const totalSubTopics = allTopics.reduce(
    (acc, t) => acc + (t.subTopics?.length || 0),
    0
  );

  return (
    <section className="mx-auto max-w-[1440px] px-3 pt-2 pb-14">
      {/* Hero Header Card */}
      <div className="mb-8 rounded-[22px] bg-gradient-to-br from-indigo-950 via-[#5b46f6] to-violet-600 px-8 py-7 text-white shadow-[0_20px_35px_-15px_rgba(79,70,229,0.45)]">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <span className="mb-2.5 inline-block rounded-full bg-white/15 px-3 py-1 text-[0.72rem] font-bold tracking-[0.08em] uppercase">
              Learning Roadmap
            </span>
            <h1 className="mb-1.5 text-[1.85rem] font-extrabold tracking-tight">
              Course Curriculum
            </h1>
            <p className="m-0 text-[0.92rem] text-white/85">
              {allTopics.length} Modules • {totalSubTopics} Lessons &amp;
              Hands-on Labs
            </p>
          </div>
        </div>
      </div>

      {/* Error UI */}
      {isError ? (
        <div
          role="alert"
          className="mx-auto max-w-[460px] rounded-[18px] border border-red-200 bg-red-50 p-9 text-center"
        >
          <p className="mb-1.5 text-[1.05rem] font-bold text-red-950">
            Unable to load course curriculum
          </p>
          <p className="mb-5 text-[0.9rem] text-red-700">
            Something went wrong while fetching the curriculum modules. Please
            check your connection and try again.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="cursor-pointer rounded-[10px] bg-[#5b46f6] px-[22px] py-2.5 text-[0.9rem] font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isFetching ? "Retrying..." : "Try Again"}
          </button>
        </div>
      ) : sections.length === 0 ? (
        /* Empty State (empty curriculum array) */
        <div className="mx-auto max-w-[460px] rounded-[18px] border border-dashed border-slate-300 bg-slate-50 p-11 text-center">
          <p className="m-0 text-base font-semibold text-slate-700">
            Course curriculum is not available yet.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-9">
          {sections.map((section) => {
            const topics = section.topics || [];
            const allExpanded =
              topics.length > 0 &&
              topics.every((t) =>
                Boolean(openTopics[`${section.name}-${t.name}`])
              );

            return (
              <div key={`${section.order}-${section.name}`}>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <h2 className="m-0 text-xl font-extrabold text-slate-900">
                      {section.name} Track
                    </h2>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[0.78rem] font-bold text-[#5b46f6]">
                      {topics.length} {topics.length === 1 ? "Day" : "Days"}
                    </span>
                  </div>

                  {topics.length > 0 && (
                    <button
                      type="button"
                      onClick={() => toggleAllInSection(section.name, topics)}
                      aria-expanded={allExpanded}
                      className="cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-[0.8rem] font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-[#5b46f6]"
                    >
                      {allExpanded ? "Collapse All" : "Expand All"}
                    </button>
                  )}
                </div>

                {/* Empty State (section without any topics) */}
                {topics.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-7 text-center text-[0.9rem] text-slate-500">
                    No topics have been added to {section.name} yet.
                  </div>
                ) : (
                  <div>
                    {topics.map((topic, index) => {
                      const topicKey = `${section.name}-${topic.name}`;
                      return (
                        <TopicAccordionCard
                          key={topicKey}
                          topicKey={topicKey}
                          topic={topic}
                          index={index}
                          isOpen={Boolean(openTopics[topicKey])}
                          onToggle={toggleTopic}
                          completedSubs={completedSubs}
                          onToggleSub={toggleSub}
                          isLast={index === topics.length - 1}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}