import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Kanban,
  Users,
  Calendar,
  Search,
  Plus,
  RefreshCw,
  HelpCircle,
  MessageSquarePlus,
  Moon,
  Sun,
  Download,
  LogOut,
} from 'lucide-react';
import {
  SERVICE_DOMAINS,
  INITIAL_LEADS,
  INITIAL_MEETINGS,
} from './data/mockCrmData';
import {
  TooltipProvider,
  Tooltip,
  CrossfadeView,
  ArcFlightOverlay,
  EASE_OUT,
} from './components/motion/MotionPrimitives';
import LeadPipelineView from './components/LeadPipelineView';
import AllLeadsView from './components/AllLeadsView';
import CalendarView from './components/CalendarView';
import LoginView from './components/LoginView';
import {
  NewLeadModal,
  ScheduleMeetingModal,
  GuidesModal,
  FeedbackModal,
  WhatsAppModal,
  LeadDetailDrawer,
} from './components/Modals';

const NAV_ITEMS = [
  { id: 'pipeline', label: 'Lead Pipeline', icon: Kanban },
  { id: 'leads', label: 'All Leads', icon: Users },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
];

const STAGE_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'due', label: 'Due' },
  { id: 'cold', label: 'Cold' },
  { id: 'warm', label: 'Warm' },
  { id: 'hot', label: 'Hot' },
];

export default function App() {
  const [user, setUser] = useState(null);
  const [concept, setConcept] = useState('precision');
  const [activeView, setActiveView] = useState('pipeline');
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [meetings, setMeetings] = useState(INITIAL_MEETINGS);

  // Filters (no badge soup!)
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('All Services');

  // Modals & Drawers
  const [newLeadOpen, setNewLeadOpen] = useState(false);
  const [newLeadStage, setNewLeadStage] = useState('cold');
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [scheduleLead, setScheduleLead] = useState(null);
  const [guidesOpen, setGuidesOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackCategory, setFeedbackCategory] = useState('Feature Idea');
  const [whatsAppLead, setWhatsAppLead] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);

  // Loading & Feedback states
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [arcFlight, setArcFlight] = useState(null);

  const notify = (message) => {
    const id = Date.now();
    setToast({ id, message });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 2400);
  };

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      notify('Pipeline synced');
    }, 480);
  };

  const filteredLeads = useMemo(() => {
    return leads.filter((l) => {
      if (stageFilter === 'due' && !l.isDue) return false;
      if (['cold', 'warm', 'hot'].includes(stageFilter) && l.stage !== stageFilter) return false;
      if (serviceFilter !== 'All Services' && l.service !== serviceFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hit =
          l.name.toLowerCase().includes(q) ||
          l.company.toLowerCase().includes(q) ||
          l.phone.includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [leads, stageFilter, serviceFilter, search]);

  const handlePromote = (leadId, targetStage, fromRect, toRect, leadName) => {
    if (fromRect && toRect) {
      const flightId = `${leadId}-${Date.now()}`;
      setArcFlight({
        id: flightId,
        label: `${leadName} → ${targetStage.toUpperCase()}`,
        fromRect,
        toRect,
      });
      setTimeout(() => setArcFlight(null), 310);
    }
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, stage: targetStage } : l))
    );
    notify(`Moved ${leadName} to ${targetStage}`);
  };

  const handleReschedule = (leadId, followUpText, isDueFlag) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId ? { ...l, followUp: followUpText, isDue: isDueFlag } : l
      )
    );
    notify(`Follow-up updated: ${followUpText}`);
  };

  const handleCreateLead = (newLead) => {
    setLeads((prev) => [newLead, ...prev]);
    notify(`Added ${newLead.name}`);
  };

  const handleUpdateLead = (leadId, patch) => {
    setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, ...patch } : l)));
    setSelectedLead((prev) => (prev?.id === leadId ? { ...prev, ...patch } : prev));
  };

  const handleDeleteLead = (leadId) => {
    setLeads((prev) => prev.filter((l) => l.id !== leadId));
    notify('Lead removed');
  };

  const handleScheduleMeeting = (meeting) => {
    setMeetings((prev) => [meeting, ...prev]);
    notify(`Scheduled meeting with ${meeting.client}`);
  };

  const isFiltered =
    stageFilter !== 'all' || serviceFilter !== 'All Services' || search.trim().length > 0;
  const effectiveLayout = isFiltered ? 'velocity' : 'kanban';

  if (!user) {
    return (
      <LoginView
        concept={concept}
        onSignIn={(loggedInUser) => {
          setUser(loggedInUser);
          notify(`Welcome back, ${loggedInUser.name}`);
        }}
      />
    );
  }

  return (
    <TooltipProvider>
      <div
        data-concept={concept}
        className="relative flex min-h-screen w-full"
        style={{ background: 'var(--bg-canvas-gradient)', color: 'var(--text-primary)' }}
      >
        {/* Ambient depth orbs for frosted glass refraction (neutral graphite in dark mode, no green slop) */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div
            className="absolute -left-20 top-10 h-96 w-96 rounded-full blur-3xl"
            style={{
              background:
                concept === 'slate' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(13, 148, 136, 0.20)',
            }}
          />
          <div
            className="absolute right-10 top-1/4 h-80 w-80 rounded-full blur-3xl"
            style={{
              background:
                concept === 'slate' ? 'rgba(161, 161, 170, 0.04)' : 'rgba(200, 155, 60, 0.14)',
            }}
          />
          <div
            className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full blur-3xl"
            style={{
              background:
                concept === 'slate' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(15, 23, 42, 0.14)',
            }}
          />
        </div>

        {/* Slim Sticky Sidebar */}
        <aside
          className="sticky top-0 z-20 hidden h-screen w-60 shrink-0 flex-col justify-between border-r p-4 md:flex"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div>
            {/* Brand */}
            <div className="flex items-center gap-2.5 px-2 py-1">
              <img
                src="/logo.png"
                alt="TheCorent"
                className="h-8 w-8 rounded-full object-contain"
              />
              <div>
                <div className="text-[14px] font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                  TheCorent
                </div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  CRM Suite
                </div>
              </div>
            </div>

            {/* Navigation — skip hover animation on high-frequency nav items */}
            <nav className="mt-6 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveView(item.id)}
                    className="btn-press flex w-full items-center justify-between rounded-lg px-3 py-2 text-[13px] font-medium"
                    style={{
                      backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                      color: active ? 'var(--accent)' : 'var(--text-secondary)',
                      transition: 'none',
                    }}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                      <span>{item.label}</span>
                    </span>
                    {item.id === 'leads' && (
                      <span className="text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                        {leads.length}
                      </span>
                    )}
                    {item.id === 'calendar' && (
                      <span className="text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                        {meetings.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Demo User Footer + Theme Toggle + Sign Out */}
          <div className="space-y-2">
            <div
              className="flex items-center justify-between gap-2 rounded-xl border p-2.5"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  AR
                </div>
                <div className="min-w-0">
                  <div className="truncate text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {user.name}
                  </div>
                  <div className="truncate text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {user.role}
                  </div>
                </div>
              </div>

              <Tooltip label={concept === 'slate' ? 'Light mode' : 'Dark mode'} side="top">
                <button
                  type="button"
                  onClick={() => {
                    const next = concept === 'slate' ? 'precision' : 'slate';
                    setConcept(next);
                    notify(next === 'slate' ? 'Dark mode enabled' : 'Light mode enabled');
                  }}
                  className="tap-target btn-press btn-ghost flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                  aria-label="Toggle dark mode"
                >
                  {concept === 'slate' ? (
                    <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
                  ) : (
                    <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  )}
                </button>
              </Tooltip>
            </div>

            <button
              type="button"
              onClick={() => setUser(null)}
              className="btn-press flex w-full items-center justify-center gap-2 rounded-lg border py-1.5 text-[12px] font-medium"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--danger-soft)',
                color: 'var(--danger)',
              }}
            >
              <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="relative z-10 flex min-w-0 flex-1 flex-col">
          {/* Top Bar */}
          <header
            className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              {/* Mobile nav pills */}
              <div className="flex items-center gap-1 md:hidden">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveView(item.id)}
                      className="tap-target flex h-8 w-8 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                        color: active ? 'var(--accent)' : 'var(--text-secondary)',
                      }}
                      aria-label={item.label}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  );
                })}
              </div>

              {/* Search */}
              <div className="relative w-full max-w-xs">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                  style={{ color: 'var(--text-muted)' }}
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search leads, company, phone…"
                  className="w-full rounded-lg border py-1.5 pl-8 pr-3 text-[13px] outline-none"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
            </div>

            {/* Right Actions — clean, no theme dropdown or 3-dot clutter */}
            <div className="flex items-center gap-2">
              <Tooltip label="CRM Quick Guides">
                <button
                  type="button"
                  onClick={() => setGuidesOpen(true)}
                  className="btn-press btn-ghost hidden items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[12px] font-medium lg:inline-flex"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <HelpCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Guides</span>
                </button>
              </Tooltip>

              <Tooltip label="Send feedback or report a bug">
                <button
                  type="button"
                  onClick={() => {
                    setFeedbackCategory('Feature Idea');
                    setFeedbackOpen(true);
                  }}
                  className="btn-press btn-ghost hidden items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[12px] font-medium lg:inline-flex"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <MessageSquarePlus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Feedback?</span>
                </button>
              </Tooltip>

              <Tooltip label="Schedule Meeting">
                <button
                  type="button"
                  onClick={() => {
                    setScheduleLead(null);
                    setScheduleOpen(true);
                  }}
                  className="tap-target btn-press btn-ghost flex h-8 w-8 items-center justify-center rounded-lg border"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                  aria-label="Schedule Meeting"
                >
                  <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </Tooltip>

              <Tooltip label="Export Leads CSV">
                <button
                  type="button"
                  onClick={() => notify('Exported leads CSV')}
                  className="tap-target btn-press btn-ghost flex h-8 w-8 items-center justify-center rounded-lg border"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                  aria-label="Export Leads CSV"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </Tooltip>

              <Tooltip label="Sync leads">
                <button
                  type="button"
                  onClick={handleRefresh}
                  className="tap-target btn-press btn-ghost flex h-8 w-8 items-center justify-center rounded-lg border"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                  aria-label="Sync leads"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </Tooltip>

              {/* Emphasized Primary CTA */}
              <button
                type="button"
                onClick={() => {
                  setNewLeadStage('cold');
                  setNewLeadOpen(true);
                }}
                className="btn-press btn-accent inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[13px] font-semibold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <Plus className="h-4 w-4" strokeWidth={2} />
                <span>New Lead</span>
              </button>
            </div>
          </header>

          {/* Filter Strip (shown on Pipeline & All Leads — NO filter badges!) */}
          {(activeView === 'pipeline' || activeView === 'leads') && (
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 sm:px-6"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center gap-1">
                {STAGE_FILTERS.map((f) => {
                  const active = stageFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setStageFilter(f.id)}
                      className="rounded-lg px-3 py-1 text-[12px] font-medium"
                      style={{
                        backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                        color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                        boxShadow: active ? 'var(--shadow-sm)' : 'none',
                        transition: 'none',
                      }}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={serviceFilter}
                  onChange={(e) => setServiceFilter(e.target.value)}
                  className="rounded-lg border px-2.5 py-1 text-[12px] font-medium outline-none"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {SERVICE_DOMAINS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                {isFiltered && activeView === 'pipeline' && (
                  <button
                    type="button"
                    onClick={() => {
                      setStageFilter('all');
                      setServiceFilter('All Services');
                      setSearch('');
                    }}
                    className="btn-press rounded-lg px-2.5 py-1 text-[11px] font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    Compact Velocity · Clear filter
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Main Content Area */}
          <main className="flex-1 p-4 sm:p-6">
            {loading ? (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                {[1, 2, 3].map((col) => (
                  <div
                    key={col}
                    className="h-72 rounded-2xl border p-4"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <div className="skeleton-shimmer h-4 w-28 rounded" />
                    <div className="skeleton-shimmer mt-4 h-24 w-full rounded-xl" />
                    <div className="skeleton-shimmer mt-3 h-24 w-full rounded-xl" />
                  </div>
                ))}
              </div>
            ) : (
              <CrossfadeView viewKey={`${activeView}-${concept}-${effectiveLayout}`}>
                {activeView === 'pipeline' && (
                  <LeadPipelineView
                    leads={filteredLeads}
                    concept={effectiveLayout}
                    onPromote={handlePromote}
                    onReschedule={handleReschedule}
                    onSelectLead={setSelectedLead}
                    onNewLeadInStage={(st) => {
                      setNewLeadStage(st);
                      setNewLeadOpen(true);
                    }}
                    onNotify={notify}
                    onWhatsApp={(lead) => setWhatsAppLead(lead)}
                    onScheduleLead={(lead) => {
                      setScheduleLead(lead);
                      setScheduleOpen(true);
                    }}
                  />
                )}

                {activeView === 'leads' && (
                  <AllLeadsView
                    leads={filteredLeads}
                    onSelectLead={setSelectedLead}
                    onNotify={notify}
                  />
                )}

                {activeView === 'calendar' && (
                  <CalendarView
                    meetings={meetings}
                    onOpenSchedule={() => {
                      setScheduleLead(null);
                      setScheduleOpen(true);
                    }}
                    onNotify={notify}
                  />
                )}
              </CrossfadeView>
            )}
          </main>
        </div>

        {/* Modals & Drawers */}
        <NewLeadModal
          open={newLeadOpen}
          onClose={() => setNewLeadOpen(false)}
          defaultStage={newLeadStage}
          onCreate={handleCreateLead}
        />

        <ScheduleMeetingModal
          open={scheduleOpen}
          onClose={() => setScheduleOpen(false)}
          initialLead={scheduleLead}
          onSchedule={handleScheduleMeeting}
        />

        <GuidesModal
          open={guidesOpen}
          onClose={() => setGuidesOpen(false)}
          onReportConfusing={() => {
            setFeedbackCategory('Something Confusing');
            setFeedbackOpen(true);
          }}
          onNotify={notify}
        />

        <FeedbackModal
          open={feedbackOpen}
          onClose={() => setFeedbackOpen(false)}
          activeView={activeView}
          defaultCategory={feedbackCategory}
          onNotify={notify}
        />

        <WhatsAppModal
          open={Boolean(whatsAppLead)}
          lead={whatsAppLead}
          onClose={() => setWhatsAppLead(null)}
          onNotify={notify}
        />

        <LeadDetailDrawer
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onUpdateLead={handleUpdateLead}
          onDeleteLead={handleDeleteLead}
          onScheduleLead={(lead) => {
            setScheduleLead(lead);
            setScheduleOpen(true);
          }}
          onWhatsApp={(lead) => setWhatsAppLead(lead)}
          onNotify={notify}
        />

        {/* Arc Flight Overlay */}
        <ArcFlightOverlay flight={arcFlight} />

        {/* Useful Feedback Toast */}
        <AnimatePresence mode="popLayout">
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              style={{
                backgroundColor: 'var(--text-primary)',
                color: 'var(--bg-surface)',
                boxShadow: 'var(--shadow-lg)',
                willChange: 'transform, opacity',
              }}
              className="fixed bottom-5 right-5 z-50 rounded-xl px-4 py-2.5 text-[13px] font-medium"
            >
              {toast.message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </TooltipProvider>
  );
}
