import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCurriculum } from '../../api/assessmentApi';
import CurriculumSkeleton from './CurriculumSkeleton';
import TopicAccordionCard from './TopicAccordionCard';

export default function CourseCurriculum({ onBack }) {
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
    queryKey: ['curriculum'],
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

  const expandAll = (sectionName, topics) => {
    setOpenTopics((prev) => {
      const next = { ...prev };
      topics.forEach((t) => {
        next[`${sectionName}-${t.name}`] = true;
      });
      return next;
    });
  };

  const collapseAll = (sectionName, topics) => {
    setOpenTopics((prev) => {
      const next = { ...prev };
      topics.forEach((t) => {
        delete next[`${sectionName}-${t.name}`];
      });
      return next;
    });
  };

  if (isPending) {
    return <CurriculumSkeleton />;
  }

  const allTopics = sections.flatMap((s) => s.topics || []);
  const totalSubTopics = allTopics.reduce((acc, t) => acc + (t.subTopics?.length || 0), 0);
  const completedCount = Object.values(completedSubs).filter(Boolean).length;
  const progressPercent = totalSubTopics > 0 ? Math.round((completedCount / totalSubTopics) * 100) : 0;

  return (
    <section style={{ maxWidth: '880px', margin: '0 auto', padding: '8px 12px 56px' }}>
      {onBack && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
          <button
            type="button"
            onClick={onBack}
            style={{
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: '8px 14px',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: '#334155',
              cursor: 'pointer',
            }}
          >
            ← Back to Builder
          </button>
        </div>
      )}

      {/* Hero Header Card */}
      <div
        style={{
          background: 'linear-gradient(135deg, #312e81 0%, #5b46f6 55%, #7c3aed 100%)',
          borderRadius: '22px',
          padding: '28px 32px',
          color: '#ffffff',
          marginBottom: '32px',
          boxShadow: '0 20px 35px -15px rgba(79, 70, 229, 0.45)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <div>
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                background: 'rgba(255, 255, 255, 0.16)',
                padding: '4px 12px',
                borderRadius: '999px',
                marginBottom: '10px',
              }}
            >
              Learning Roadmap
            </span>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0 0 6px', letterSpacing: '-0.02em' }}>
              Course Curriculum
            </h1>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'rgba(255, 255, 255, 0.85)' }}>
              {allTopics.length} Modules • {totalSubTopics} Lessons & Hands-on Labs
            </p>
          </div>

          {!isError && sections.length > 0 && (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.28)',
                backdropFilter: 'blur(8px)',
                borderRadius: '16px',
                padding: '14px 18px',
                minWidth: '210px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '8px' }}>
                <span style={{ opacity: 0.9 }}>Syllabus Progress</span>
                <span style={{ fontWeight: 700 }}>{progressPercent}%</span>
              </div>
              <div
                style={{
                  height: '7px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '999px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${progressPercent}%`,
                    height: '100%',
                    background: '#34d399',
                    borderRadius: '999px',
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4.5 Error UI */}
      {isError ? (
        <div
          role="alert"
          style={{
            background: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '18px',
            padding: '36px',
            textAlign: 'center',
            maxWidth: '460px',
            margin: '0 auto',
          }}
        >
          <p style={{ fontSize: '1.05rem', fontWeight: 700, color: '#7f1d1d', margin: '0 0 6px' }}>
            Unable to load course curriculum
          </p>
          <p style={{ fontSize: '0.9rem', color: '#b91c1c', margin: '0 0 22px' }}>
            Something went wrong while fetching the curriculum modules. Please check your connection and try again.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            style={{
              padding: '10px 22px',
              borderRadius: '10px',
              background: '#5b46f6',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.9rem',
              border: 'none',
              cursor: isFetching ? 'not-allowed' : 'pointer',
              opacity: isFetching ? 0.5 : 1,
            }}
          >
            {isFetching ? 'Retrying...' : 'Try Again'}
          </button>
        </div>
      ) : sections.length === 0 ? (
        /* 4.6 Empty State (empty curriculum array) */
        <div
          style={{
            background: '#f8fafc',
            border: '1px dashed #cbd5e1',
            borderRadius: '18px',
            padding: '44px',
            textAlign: 'center',
            maxWidth: '460px',
            margin: '0 auto',
          }}
        >
          <p style={{ fontSize: '1rem', fontWeight: 600, color: '#334155', margin: 0 }}>
            Course curriculum is not available yet.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
          {sections.map((section) => {
            const topics = section.topics || [];

            return (
              <div key={`${section.order}-${section.name}`}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    marginBottom: '20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                      {section.name} Track
                    </h2>
                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: '#5b46f6',
                        background: '#eef2ff',
                        padding: '4px 10px',
                        borderRadius: '999px',
                      }}
                    >
                      {topics.length} {topics.length === 1 ? 'Day' : 'Days'}
                    </span>
                  </div>

                  {topics.length > 0 && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={() => expandAll(section.name, topics)}
                        style={{
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px',
                          padding: '6px 12px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: '#334155',
                          cursor: 'pointer',
                        }}
                      >
                        Expand All
                      </button>
                      <button
                        type="button"
                        onClick={() => collapseAll(section.name, topics)}
                        style={{
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px',
                          padding: '6px 12px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: '#334155',
                          cursor: 'pointer',
                        }}
                      >
                        Collapse All
                      </button>
                    </div>
                  )}
                </div>

                {/* 4.6 Empty State (section without any topics) */}
                {topics.length === 0 ? (
                  <div
                    style={{
                      background: '#f8fafc',
                      border: '1px dashed #cbd5e1',
                      borderRadius: '16px',
                      padding: '28px',
                      textAlign: 'center',
                      fontSize: '0.9rem',
                      color: '#64748b',
                    }}
                  >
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