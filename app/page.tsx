'use client';
import { useMemo, useState } from 'react';

type Task = 'repurpose' | 'caption' | 'calendar' | 'brand' | 'safety' | 'chat';
type Message = { role: 'user' | 'assistant'; content: string };
const tasks: { id: Task; title: string; desc: string; icon: string }[] = [
  { id: 'repurpose', title: 'Repurpose content', desc: 'One source → many platform formats', icon: '✦' },
  { id: 'caption', title: 'Write captions', desc: 'Hooks, captions, hashtags and CTAs', icon: '✎' },
  { id: 'calendar', title: 'Plan my week', desc: 'Build a practical publishing calendar', icon: '▦' },
  { id: 'brand', title: 'Brand voice', desc: 'Create a consistent voice guide', icon: '◈' },
  { id: 'safety', title: 'Safety & rights check', desc: 'Flag risks before publishing', icon: '⌑' },
  { id: 'chat', title: 'Ask CreatorOS', desc: 'Brainstorm and refine an idea', icon: '✧' },
];
const initial: Message[] = [{ role: 'assistant', content: 'Hey! I’m your CreatorOS content partner. Share a video transcript, podcast notes, article or idea. I can turn it into platform-ready content, keep your brand voice consistent and flag issues to review before publishing. What are we creating today?' }];

export default function Home() {
  const [task, setTask] = useState<Task>('repurpose');
  const [messages, setMessages] = useState<Message[]>(initial);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<'demo' | 'ai'>('demo');
  const [source, setSource] = useState('');
  const [platforms, setPlatforms] = useState(['Instagram', 'LinkedIn', 'YouTube']);
  const [copied, setCopied] = useState(false);
  const activeTask = useMemo(() => tasks.find(t => t.id === task)!, [task]);

  async function send(text = input) {
    if (!text.trim() || busy) return;
    const userMessage: Message = { role: 'user', content: text.trim() };
    const next = [...messages, userMessage]; setMessages(next); setInput(''); setBusy(true);
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text.trim(), task, history: messages.slice(-8) }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setMessages([...next, { role: 'assistant', content: data.reply }]); setMode(data.mode);
    } catch (e) { setMessages([...next, { role: 'assistant', content: `Sorry — ${(e as Error).message}` }]); }
    finally { setBusy(false); }
  }
  function togglePlatform(p: string) { setPlatforms(old => old.includes(p) ? old.filter(x => x !== p) : [...old, p]); }
  async function copyLatest() { const text = messages.filter(m => m.role === 'assistant').at(-1)?.content || ''; await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1600); }

  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">C</div><div><b>CreatorOS</b><small>AI CONTENT STUDIO</small></div></div>
      <div className="workspace"><span className="avatar">M</span><div><b>My workspace</b><small>Creator plan</small></div><span className="dots">•••</span></div>
      <div className="side-label">WORKSPACE</div>
      <button className="nav active"><span>⌂</span> Overview</button><button className="nav" onClick={() => setTask('repurpose')}><span>✧</span> Content studio</button><button className="nav" onClick={() => setTask('calendar')}><span>▦</span> Content calendar <em>New</em></button><button className="nav" onClick={() => setTask('brand')}><span>◈</span> Brand voice</button>
      <div className="side-label tools-label">AI AGENTS</div>
      {tasks.map(t => <button key={t.id} className={`nav ${task === t.id ? 'selected' : ''}`} onClick={() => setTask(t.id)}><span>{t.icon}</span>{t.title}</button>)}
      <div className="sidebar-bottom"><div className="upgrade"><div className="spark">✦</div><b>Make every idea go further.</b><p>Build a consistent content engine with CreatorOS.</p><button onClick={() => setTask('chat')}>Explore workspace <span>↗</span></button></div><div className="profile"><span className="avatar">MS</span><div><b>My account</b><small>Free workspace</small></div><span className="dots">•••</span></div></div>
    </aside>

    <section className="main-area">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>Content studio</b></div><div className="top-actions"><span className={`mode-pill ${mode === 'ai' ? 'live' : ''}`}><i/> {mode === 'ai' ? 'AI connected' : 'Demo mode'}</span><button className="icon-btn" aria-label="Notifications">♧</button><span className="avatar small-avatar">MS</span></div></header>
      <div className="content-wrap">
        <div className="welcome-row"><div><div className="eyebrow"><span/> YOUR CREATIVE COMMAND CENTER</div><h1>Make one idea go <span>further.</span></h1><p>Turn your best content into a consistent presence everywhere.</p></div><div className="date-chip">✧ &nbsp; Tuesday, December 15</div></div>
        <div className="stats-grid"><div className="stat-card"><div className="stat-top"><span>CONTENT PIECES</span><span className="stat-icon purple">✧</span></div><strong>24</strong><small><b>+18%</b> vs. last month</small><div className="mini-bars">{[30,45,38,65,48,75,58,90,70,100,78,88].map((n,i)=><i key={i} style={{height:`${n}%`}}/>)}</div></div><div className="stat-card"><div className="stat-top"><span>PLATFORMS</span><span className="stat-icon blue">◉</span></div><strong>4</strong><small>Across your content workflow</small><div className="platform-icons"><i>◎</i><i>in</i><i>▶</i><i>𝕏</i></div></div><div className="stat-card"><div className="stat-top"><span>TIME SAVED</span><span className="stat-icon green">◷</span></div><strong>8.5<span className="unit"> hrs</span></strong><small><b>+2.3 hrs</b> this week</small><div className="progress"><i/></div></div><div className="stat-card"><div className="stat-top"><span>BRAND CONSISTENCY</span><span className="stat-icon orange">◈</span></div><strong>92<span className="unit">%</span></strong><small><b>+5%</b> voice alignment score</small><div className="progress orange-progress"><i/></div></div></div>

        <div className="studio-grid">
          <section className="chat-panel panel"><div className="panel-head"><div className="agent-heading"><div className="agent-icon">✦</div><div><h2>CreatorOS assistant</h2><p>Your AI-powered content partner</p></div></div><button className="more-btn" onClick={() => setMessages(initial)}>↻ &nbsp; New chat</button></div>
            <div className="task-strip">{tasks.slice(0,5).map(t=><button key={t.id} className={`task-chip ${task===t.id?'chosen':''}`} onClick={()=>setTask(t.id)}><span>{t.icon}</span>{t.title}</button>)}</div>
            <div className="chat-messages">{messages.map((m,i)=><div className={`message ${m.role}`} key={i}><div className="message-avatar">{m.role==='assistant'?'✦':'MS'}</div><div className="message-body"><div className="message-name">{m.role==='assistant'?'CreatorOS':'You'} <small>{m.role==='assistant'?'AI AGENT':''}</small></div><div className="message-text">{m.content.split('\n').map((line,j)=><p key={j}>{line.startsWith('**')&&line.endsWith('**')?<b>{line.slice(2,-2)}</b>:line.startsWith('## ')?<b>{line.slice(3)}</b>:line.replaceAll('**','')}</p>)}</div></div></div>)}{busy&&<div className="typing"><span/><span/><span/> CreatorOS is thinking…</div>}</div>
            <div className="composer"><div className="composer-tools"><span className="context-label">WORKING ON: <b>{activeTask.title.toUpperCase()}</b></span><button onClick={copyLatest}>▢ {copied?'Copied':'Copy latest'}</button></div><div className="input-row"><textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}}} placeholder="Paste your transcript, article, podcast notes or ask CreatorOS anything…" rows={2}/><button className="send-btn" disabled={busy||!input.trim()} onClick={()=>send()}>↑</button></div><div className="composer-foot"><span>↵ Enter to send · Shift + Enter for new line</span><span>AI can make mistakes. Review before publishing.</span></div></div>
          </section>

          <aside className="right-column"><section className="panel source-panel"><div className="right-head"><div><h3>Quick repurpose</h3><p>Start with your source content</p></div><span className="right-symbol">✧</span></div><label className="field-label">SOURCE CONTENT</label><textarea className="source-input" value={source} onChange={e=>setSource(e.target.value)} placeholder="Paste a video transcript, article or podcast summary…"/><label className="field-label platform-label">PUBLISHING CHANNELS</label><div className="channel-list">{['Instagram','LinkedIn','YouTube','X / Twitter'].map((p,i)=><button key={p} className={`channel ${platforms.includes(p)?'on':''}`} onClick={()=>togglePlatform(p)}><span className={`channel-logo logo-${i}`}>{['◎','in','▶','𝕏'][i]}</span>{p}<span className="check">{platforms.includes(p)?'✓':''}</span></button>)}</div><button className="primary-btn" disabled={!source.trim()||!platforms.length||busy} onClick={()=>{setTask('repurpose');send(`Repurpose this source content for ${platforms.join(', ')}. Create platform-specific hooks, captions and scripts. Preserve the meaning and brand voice.\n\nSOURCE:\n${source}`);}}>✦ &nbsp; Generate content pack <span>→</span></button><p className="micro-note">Your source stays in this session. Nothing is published automatically.</p></section>
            <section className="panel workflow-panel"><div className="right-head"><div><h3>Publishing workflow</h3><p>From raw idea to ready-to-post</p></div><span className="right-symbol muted">↗</span></div><div className="workflow"><div className="workflow-step"><span className="step-number done">✓</span><div><b>Source content</b><small>Paste or describe your content</small></div><span className="step-status">READY</span></div><div className="workflow-step"><span className="step-number current">2</span><div><b>AI repurposing</b><small>Adapt for each platform</small></div><span className="step-status current-text">NEXT</span></div><div className="workflow-step"><span className="step-number">3</span><div><b>Safety & rights review</b><small>Check before publishing</small></div></div><div className="workflow-step"><span className="step-number">4</span><div><b>Schedule & publish</b><small>Connect a publishing service</small></div></div></div><div className="workflow-foot"><span>●</span> Human approval required before publishing</div></section>
            <div className="tip-card"><span>✦</span><div><b>Creator tip</b><p>One strong long-form idea can become a week of useful, platform-native content.</p></div></div>
          </aside>
        </div>
        <footer>CREATOROS <span>·</span> Built for creators who think bigger. <span className="footer-right">AI-assisted · Human-approved</span></footer>
      </div>
    </section>
  </main>;
}
