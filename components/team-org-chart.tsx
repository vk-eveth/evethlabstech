'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { orgChart, teamMembers, type TeamMember } from '@/lib/team-data'

const lead = teamMembers.find((member) => member.department === 'Leadership') ?? teamMembers[0]

function OrgNode({ member, active, onSelect }: { member: TeamMember; active: boolean; onSelect: (id: string) => void }) {
  return <button type="button" className={`org-node${active ? ' is-active' : ''}`} aria-pressed={active} aria-controls="team-bio" onClick={() => onSelect(member.id)}>
    <span className="org-avatar" aria-hidden="true">{member.photo ? <img src={member.photo} alt="" /> : member.monogram}</span>
    <span className="org-node-copy"><span className="org-role">{member.role}</span><span className="org-name">{member.name}</span></span>
    <Plus className="org-node-icon" size={16} aria-hidden="true" />
  </button>
}

export function TeamOrgChart() {
  const [activeId, setActiveId] = useState(lead.id)
  const active = teamMembers.find((member) => member.id === activeId) ?? lead

  return <div className="org-chart">
    <div className="org-root">
      <OrgNode member={lead} active={active.id === lead.id} onSelect={setActiveId} />
    </div>
    <div className="org-branches">
      {orgChart.map((branch) => <div className="org-branch" key={branch.label}>
        <p className="org-branch-label">{branch.label}</p>
        <div className="org-stack">{branch.members.map((member) => <OrgNode key={member.id} member={member} active={active.id === member.id} onSelect={setActiveId} />)}</div>
      </div>)}
    </div>
    <div className="org-bio glass-card" id="team-bio" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.div key={active.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .25 }}>
          <p className="eyebrow">{active.department}</p>
          <h3>{active.name}</h3>
          <p className="org-bio-role">{active.role}</p>
          {active.bio.map((paragraph) => <p className="org-bio-body" key={paragraph}>{paragraph}</p>)}
          <div className="org-focus">{active.focus.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        </motion.div>
      </AnimatePresence>
    </div>
  </div>
}
