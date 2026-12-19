import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers } from 'lucide-react';
import { SKILL_GROUPS, SKILLS_LEARNING_NOTE } from '../data/skills';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useAnimationSettings } from '../hooks/useAnimationSettings';
import { listItem, listStagger } from '../lib/motion';
import Section from '../components/ui/Section';
import AnimatedTabs from '../components/ui/AnimatedTabs';

const SkillsPage = () => {
  useDocumentMeta({
    title: 'Skills | Sahil',
    description:
      'Languages, Frontend, Backend, Databases, Tools & Cloud, and AI/ML technologies used by Sahil Miya Teli.',
    path: '/skills',
  });

  const [activeGroup, setActiveGroup] = useState('all');
  const { animationsEnabled } = useAnimationSettings();
  const marqueeRow1 = SKILL_GROUPS.slice(0, 3).flatMap((g) =>
    g.skills.map((s) => ({ name: s.name, group: g.title }))
  );
  const marqueeRow2 = SKILL_GROUPS.slice(3).flatMap((g) =>
    g.skills.map((s) => ({ name: s.name, group: g.title }))
  );

  const visibleGroups =
    activeGroup === 'all' ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.id === activeGroup);

  return (
    <div>
      <Section
        ruled={false}
        number="01"
        titleAs="h1"
        eyebrow={
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" />
            Skills
          </span>
        }
        title="Technical Stack"
        subtitle="Organized by domain in a clean typographic index, with no arbitrary skill percentages."
      >
        {/* Dual-Track Moving Technical Stack Marquee */}
        <div className="mb-10 space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
          <div className="flex w-max">
            <motion.div
              className="flex shrink-0 items-center gap-3 pr-3"
              animate={animationsEnabled ? { x: ['0%', '-50%'] } : undefined}
              transition={
                animationsEnabled
                  ? { duration: 28, repeat: Infinity, ease: 'linear' }
                  : undefined
              }
            >
              {[...marqueeRow1, ...marqueeRow1].map((item, idx) => (
                <span
                  key={`skills-r1-${item.name}-${idx}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 font-mono text-xs text-[var(--text)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  <span>{item.name}</span>
                  <span className="text-[10px] text-[var(--text-subtle)]">{item.group}</span>
                </span>
              ))}
            </motion.div>
          </div>

          <div className="flex w-max">
            <motion.div
              className="flex shrink-0 items-center gap-3 pr-3"
              animate={animationsEnabled ? { x: ['-50%', '0%'] } : undefined}
              transition={
                animationsEnabled
                  ? { duration: 32, repeat: Infinity, ease: 'linear' }
                  : undefined
              }
            >
              {[...marqueeRow2, ...marqueeRow2].map((item, idx) => (
                <span
                  key={`skills-r2-${item.name}-${idx}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface-2)]/80 px-4 py-2 font-mono text-xs text-[var(--text)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--amber)]" />
                  <span>{item.name}</span>
                  <span className="text-[10px] text-[var(--text-subtle)]">{item.group}</span>
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Animated Filter Tabs */}
        <div className="mb-10">
          <AnimatedTabs
            items={[
              { id: 'all', label: 'All' },
              ...SKILL_GROUPS.map((g) => ({ id: g.id, label: g.title })),
            ]}
            activeId={activeGroup}
            onChange={setActiveGroup}
            layoutId="skills-filter-tab"
            ariaLabel="Filter skill categories"
          />
        </div>

        {/* Non-card Ruled Directory */}
        <motion.div
          key={activeGroup}
          initial="hidden"
          animate="visible"
          variants={listStagger}
          className="divide-y divide-[var(--border)] border-y border-[var(--border)]"
        >
          {visibleGroups.map((group) => (
            <motion.div
              key={group.id}
              variants={listItem}
              className="grid gap-6 py-8 md:grid-cols-12 md:items-start"
            >
              <div className="md:col-span-4 min-w-0">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs text-[var(--accent-2)]">{group.number}</span>
                  <h3 className="font-display text-2xl text-[var(--text)]">{group.title}</h3>
                </div>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">{group.subtitle}</p>
              </div>

              <div className="md:col-span-8 min-w-0 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group border-l border-[var(--border-strong)] pl-3.5 py-0.5 transition-all duration-150 hover:border-[var(--accent)] hover:translate-x-0.5"
                  >
                    <h4 className="font-sans text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                      {skill.name}
                    </h4>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">{skill.note}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-8 font-mono text-xs text-[var(--text-muted)]">{SKILLS_LEARNING_NOTE}</p>
      </Section>
    </div>
  );
};

export default SkillsPage;
