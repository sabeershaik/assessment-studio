import React, { useId } from 'react';

export default function TopicAccordionCard({
  topicKey,
  topic,
  index,
  isOpen,
  onToggle,
  completedSubs = {},
  onToggleSub,
  isLast,
}) {
  const panelId = useId();
  const headerId = useId();
  const subTopics = topic.subTopics || [];
  const completedCount = subTopics.filter((_, idx) => completedSubs[`${topicKey}-${idx}`]).length;
  const allDone = subTopics.length > 0 && completedCount === subTopics.length;
  const dayNumber = String(index + 1).padStart(2, '0');

  return (
    <div style={{ display: 'flex', gap: '18px', position: 'relative' }}>
      {/* Left Timeline Node & Connector Line */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          flexShrink: 0,
          width: '42px',
        }}
      >
        <div
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '14px',
            background: allDone
              ? 'linear-gradient(135deg, #10b981, #059669)'
              : isOpen
              ? 'linear-gradient(135deg, #5b46f6, #7c3aed)'
              : '#eef2ff',
            color: allDone || isOpen ? '#ffffff' : '#4f46e5',
            fontWeight: 800,
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: isOpen ? '0 8px 20px rgba(91, 70, 246, 0.28)' : 'none',
            transition: 'all 0.25s ease',
          }}
        >
          {allDone ? '✓' : dayNumber}
        </div>

        {!isLast && (
          <div
            style={{
              width: '2px',
              flex: 1,
              minHeight: '24px',
              background: isOpen
                ? 'linear-gradient(180deg, #6366f1 0%, #e5e7eb 100%)'
                : '#e5e7eb',
              margin: '6px 0',
              borderRadius: '2px',
              transition: 'background 0.25s ease',
            }}
          />
        )}
      </div>

      {/* Right Main Card */}
      <div
        style={{
          flex: 1,
          marginBottom: isLast ? 0 : '18px',
          background: '#ffffff',
          borderRadius: '18px',
          border: isOpen ? '1.5px solid #6366f1' : '1px solid #e5e7eb',
          boxShadow: isOpen
            ? '0 14px 30px -10px rgba(79, 70, 229, 0.16)'
            : '0 2px 8px rgba(15, 23, 42, 0.03)',
          overflow: 'hidden',
          transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
        }}
      >
        <h3 style={{ margin: 0 }}>
          <button
            id={headerId}
            type="button"
            onClick={() => onToggle(topicKey)}
            aria-expanded={isOpen}
            aria-controls={panelId}
            style={{
              width: '100%',
              background: isOpen ? 'linear-gradient(90deg, #f8f7ff 0%, #ffffff 100%)' : '#ffffff',
              border: 'none',
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              textAlign: 'left',
              cursor: 'pointer',
              boxShadow: 'none',
              transition: 'background 0.25s ease',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: '#5b46f6',
                    background: '#eef2ff',
                    padding: '3px 10px',
                    borderRadius: '999px',
                  }}
                >
                  Module {index + 1}
                </span>
                <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 500 }}>
                  {completedCount}/{subTopics.length} completed
                </span>
              </div>

              <div style={{ fontSize: '1.08rem', fontWeight: 700, color: '#0f172a', lineHeight: 1.35 }}>
                {topic.name}
              </div>
            </div>

            {/* Expand / Collapse Chevron Icon */}
            <span
              aria-hidden="true"
              style={{
                width: '32px',
                height: '32px',
                minWidth: '32px',
                borderRadius: '10px',
                background: isOpen ? '#5b46f6' : '#f1f5f9',
                color: isOpen ? '#ffffff' : '#334155',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background-color 0.25s ease, color 0.25s ease',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
          </button>
        </h3>

        {/* Smooth Accordion Body Transition */}
        <div
          id={panelId}
          role="region"
          aria-labelledby={headerId}
          aria-hidden={!isOpen}
          style={{
            display: 'grid',
            gridTemplateRows: isOpen ? '1fr' : '0fr',
            opacity: isOpen ? 1 : 0,
            transition: 'grid-template-rows 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease',
          }}
        >
          <div style={{ overflow: 'hidden' }}>
            <div style={{ padding: '0 24px 22px' }}>
              <div style={{ height: '1px', background: '#f1f5f9', marginBottom: '16px' }} />
              {subTopics.length === 0 ? (
                <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>
                  No sub-topics listed for this session.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {subTopics.map((sub, idx) => {
                    const key = `${topicKey}-${idx}`;
                    const checked = Boolean(completedSubs[key]);
                    const isActivity =
                      sub.name.toLowerCase().startsWith('activity:') ||
                      sub.name.toLowerCase().startsWith('hands-on') ||
                      sub.name.toLowerCase().startsWith('mini-project');

                    return (
                      <div
                        key={idx}
                        onClick={() => onToggleSub(key)}
                        role="checkbox"
                        aria-checked={checked}
                        tabIndex={isOpen ? 0 : -1}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onToggleSub(key);
                          }
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          padding: '12px 14px',
                          borderRadius: '12px',
                          background: checked ? '#f5f3ff' : '#f8fafc',
                          border: checked ? '1px solid #c4b5fd' : '1px solid transparent',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span
                            aria-hidden="true"
                            style={{
                              width: '20px',
                              height: '20px',
                              minWidth: '20px',
                              borderRadius: '6px',
                              border: checked ? 'none' : '2px solid #cbd5e1',
                              background: checked ? '#5b46f6' : '#ffffff',
                              color: '#ffffff',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                            }}
                          >
                            {checked ? '✓' : ''}
                          </span>
                          <span
                            style={{
                              fontSize: '0.93rem',
                              color: checked ? '#4c1d95' : '#1e293b',
                              fontWeight: checked ? 600 : 400,
                              textDecoration: checked ? 'line-through' : 'none',
                              opacity: checked ? 0.85 : 1,
                            }}
                          >
                            {sub.name}
                          </span>
                        </div>

                        {isActivity && (
                          <span
                            style={{
                              fontSize: '0.7rem',
                              fontWeight: 700,
                              color: '#b45309',
                              background: '#fef3c7',
                              padding: '3px 9px',
                              borderRadius: '999px',
                              flexShrink: 0,
                            }}
                          >
                            Hands-on Lab
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}