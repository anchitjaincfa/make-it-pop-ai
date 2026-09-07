'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const steps = ['Intake', 'Evidence', 'POV', 'Routes', 'Brief', 'Share'] as const;
type Step = (typeof steps)[number];
type EvidenceState = 'accepted' | 'editing' | 'ignored';

const initialEvidence = [
  { id: 1, quote: 'I want a home that looks considered, not copied.', source: 'Customer interview · 04:12', state: 'accepted' as EvidenceState },
  { id: 2, quote: 'Most paint brands sell confidence through endless choice. That is exactly what makes choosing exhausting.', source: 'Category scan · 18 competitor pages', state: 'accepted' as EvidenceState },
  { id: 3, quote: 'Premium colour without the showroom theatre.', source: 'Founder note · Intake response', state: 'editing' as EvidenceState },
];

const routeData = [
  {
    id: 'permission',
    number: '01',
    title: 'Permission to choose',
    line: 'The colour you keep coming back to is the one.',
    thought: 'Turn decision anxiety into self-trust. We remove expert theatre and make instinct feel like the premium choice.',
    look: 'One decisive swatch. Expansive negative space. Cropped domestic details that feel lived-in, never staged.',
    why: 'Competitors add proof and choice. This route subtracts both—and makes conviction the status signal.',
    tone: '#E95F40',
  },
  {
    id: 'lived',
    number: '02',
    title: 'Made for living in',
    line: 'Beautiful enough to notice. Easy enough to forget.',
    thought: 'Reframe premium paint around what happens after the reveal: ordinary life, made quietly richer.',
    look: 'Daylight, fingerprints, half-read books. Colour appears as atmosphere rather than a product sample.',
    why: 'The category freezes perfect rooms. This route owns motion, mess and the emotional afterlife of colour.',
    tone: '#C7D4C1',
  },
  {
    id: 'small',
    number: '03',
    title: 'A small act of nerve',
    line: 'Change the room. Keep everything else.',
    thought: 'Make painting feel like the highest-leverage creative act available to someone who wants change now.',
    look: 'Before-and-after held in one frame. Hard colour interruptions. Editorial typography with useful specificity.',
    why: 'Renovation brands sell transformation as a project. This route makes transformation immediate and attainable.',
    tone: '#F3C44E',
  },
];

export default function MakeItPopWorkspace({ initialStep = 'Intake' as Step }) {
  const [activeStep, setActiveStep] = useState<Step>(initialStep);
  const [evidence, setEvidence] = useState(initialEvidence);
  const [selectedRoute, setSelectedRoute] = useState('permission');
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const modalRef = useRef<HTMLElement>(null);
  const shareTriggerRef = useRef<HTMLButtonElement>(null);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState<string[]>([]);
  const [critiqueVisible, setCritiqueVisible] = useState(true);
  const [brief, setBrief] = useState({
    audience: 'Design-aware renters and first-home owners who care about their space but distrust “good taste” gatekeeping.',
    problem: 'The category makes choosing colour feel like a test. More options create more fear of getting it wrong.',
    proposition: 'Your instinct is enough.',
    proof: 'A tightly edited palette, peel-and-stick sampling, and finish guidance written for real rooms.',
    action: 'Order three samples and decide in your own light.',
  });
  const accepted = useMemo(() => evidence.filter((item) => item.state === 'accepted').length, [evidence]);

  const shareLink = 'demo.makeitpop.ai/review/fable-route-' + (routeData.find((route) => route.id === selectedRoute)?.number ?? '01');

  useEffect(() => {
    if (!shareOpen) return;
    const modal = modalRef.current;
    const focusable = modal?.querySelectorAll<HTMLElement>('button, input, textarea, select, a[href], [tabindex]:not([tabindex="-1"])');
    focusable?.[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShareOpen(false);
      if (event.key === 'Tab' && focusable?.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('keydown', onKeyDown); shareTriggerRef.current?.focus(); };
  }, [shareOpen]);

  const copyShareLink = async () => {
    try { await navigator.clipboard.writeText(shareLink); setCopied(true); setTimeout(() => setCopied(false), 1600); }
    catch { setCopied(false); }
  };

  const move = (delta: number) => {
    const next = Math.max(0, Math.min(steps.length - 1, steps.indexOf(activeStep) + delta));
    setActiveStep(steps[next]);
  };

  const download = () => {
    const route = routeData.find((item) => item.id === selectedRoute);
    const file = new Blob([
      ['MAKE IT POP — STRATEGY BRIEF', '', ...Object.entries(brief).map(([key, value]) => key.toUpperCase() + '\n' + value), '', 'SELECTED ROUTE', route?.title, route?.line].flat().join('\n\n')
    ], { type: 'text/plain;charset=utf-8' });
    const href = URL.createObjectURL(file);
    const anchor = document.createElement('a');
    anchor.href = href;
    anchor.download = 'make-it-pop-brief.txt';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(href), 0);
  };

  return (
    <main id="main-content" tabIndex={-1} className="mip-shell">
      <header className="mip-nav">
        <button className="mip-brand" onClick={() => setActiveStep('Intake')} aria-label="Make it Pop home">
          <span className="mip-mark">M</span><span>Make it Pop</span>
        </button>
        <div className="mip-project">
          <span className="mip-project-label">Project</span>
          <strong>Colour, without the crisis</strong>
          <span className="mip-live"><i /> Demo · not saved</span>
        </div>
        <div className="mip-nav-actions">
          <button className="mip-quiet" onClick={download}>Export brief</button>
          <button ref={shareTriggerRef} className="mip-primary" onClick={() => setShareOpen(true)}>Share for review</button>
          <span className="mip-avatar" aria-label="Current user">AJ</span>
        </div>
      </header>

      <div className="mip-progress" aria-label="Project progress">
        <div className="mip-progress-track" />
        {steps.map((step, index) => {
          const current = step === activeStep;
          const complete = index < steps.indexOf(activeStep);
          return (
            <button key={step} className={current ? 'active' : complete ? 'complete' : ''} onClick={() => setActiveStep(step)} aria-current={current ? 'step' : undefined}>
              <span>{complete ? '✓' : index + 1}</span>
              <small>{step}</small>
            </button>
          );
        })}
      </div>

      <section className="mip-workspace">
        <aside className="mip-context">
          <p className="mip-eyebrow">Brand / Fable Paint</p>
          <h1>Find the idea that makes the brief inevitable.</h1>
          <p>Make it Pop turns scattered inputs into evidence-backed creative direction. Every leap stays traceable.</p>
          <dl>
            <div><dt>Challenge</dt><dd>Escape premium-paint sameness</dd></div>
            <div><dt>Audience</dt><dd>Design-aware, choice-tired</dd></div>
            <div><dt>Deliverable</dt><dd>Launch platform + brief</dd></div>
          </dl>
          <div className="mip-signal">
            <span>Signal quality</span><strong>{accepted}/{evidence.length} grounded</strong>
            <div><i style={{ width: (accepted / evidence.length) * 100 + '%' }} /></div>
          </div>
        </aside>

        <div className="mip-stage">
          <div className="mip-stage-head">
            <div>
              <p className="mip-eyebrow">Step {steps.indexOf(activeStep) + 1} of {steps.length}</p>
              <h2>{activeStep}</h2>
            </div>
            <div className="mip-step-actions">
              <button disabled={activeStep === 'Intake'} onClick={() => move(-1)}>← Back</button>
              <button disabled={activeStep === 'Share'} onClick={() => move(1)}>Continue →</button>
            </div>
          </div>

          {activeStep === 'Intake' && (
            <div className="mip-grid">
              <section className="mip-paper">
                <p className="mip-kicker">01 / The ask</p>
                <h3>Launch Fable as the paint brand for people with taste—and no appetite for performance.</h3>
                <label>What must the work change?
                  <textarea defaultValue="Make choosing paint feel personal and energising, not like an exam someone else has the answers to." />
                </label>
                <div className="mip-inline-fields">
                  <label>Market<input defaultValue="UK / DTC" /></label>
                  <label>Launch<input defaultValue="Spring 2027" /></label>
                </div>
              </section>
              <section className="mip-paper mip-source-list">
                <div className="mip-row"><p className="mip-kicker">Inputs received</p><span>4 sources</span></div>
                {['Founder intake · 12 answers', 'Customer interviews · 6 transcripts', 'Category scan · 18 brands', 'Launch constraints · 1 page'].map((source, index) => (
                  <button key={source}><span>{String(index + 1).padStart(2, '0')}</span><strong>{source}</strong><i>Ready</i></button>
                ))}
                <p className="mip-note">Demo fixture · No external accounts are connected.</p>
              </section>
            </div>
          )}

          {activeStep === 'Evidence' && (
            <div className="mip-evidence">
              <div className="mip-callout">
                <span>TENSION FOUND</span>
                <h3>People want confident rooms, but the category makes confidence feel outsourced.</h3>
                <p>Supported by customer language, competitor framing and the founder’s product choices.</p>
              </div>
              {evidence.map((item) => (
                <article key={item.id} className={'mip-evidence-row ' + item.state}>
                  <div className="mip-quote">
                    <span>“</span>
                    {item.state === 'editing' ? (
                      <textarea value={item.quote} onChange={(event) => setEvidence(evidence.map((entry) => entry.id === item.id ? { ...entry, quote: event.target.value } : entry))} />
                    ) : <p>{item.quote}</p>}
                    <small>{item.source}</small>
                  </div>
                  <div className="mip-evidence-actions">
                    <button onClick={() => setEvidence(evidence.map((entry) => entry.id === item.id ? { ...entry, state: 'accepted' } : entry))}>Accept</button>
                    <button onClick={() => setEvidence(evidence.map((entry) => entry.id === item.id ? { ...entry, state: 'editing' } : entry))}>Edit</button>
                    <button onClick={() => setEvidence(evidence.map((entry) => entry.id === item.id ? { ...entry, state: 'ignored' } : entry))}>Ignore</button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeStep === 'POV' && (
            <div className="mip-pov">
              <div className="mip-strike">“Premium paint for beautiful homes.” <span>GENERIC CLAIM</span></div>
              <p className="mip-kicker">Strategic point of view</p>
              <blockquote>Good taste isn’t knowing the rules.<br /><em>It’s trusting what you like.</em></blockquote>
              <p className="mip-pov-copy">Fable will make self-trust feel more sophisticated than expertise. We win by editing the choice, demystifying the decision and celebrating rooms with an owner—not a stylist.</p>
              <div className="mip-pov-proof">
                <div><span>Because</span><p>Choice overload is the shared category pain.</p></div>
                <div><span>So we</span><p>Turn a smaller palette into a confidence product.</p></div>
                <div><span>Not</span><p>Another promise of “effortless transformation.”</p></div>
              </div>
            </div>
          )}

          {activeStep === 'Routes' && (
            <div className="mip-routes">
              {routeData.map((route) => (
                <article key={route.id} className={selectedRoute === route.id ? 'selected' : ''}>
                  <button className="mip-route-select" onClick={() => setSelectedRoute(route.id)} aria-pressed={selectedRoute === route.id}>
                    <span>{selectedRoute === route.id ? 'Selected' : 'Select route'}</span>
                  </button>
                  <div className="mip-route-color" style={{ background: route.tone }}><b>{route.number}</b><strong>{route.title}</strong></div>
                  <div className="mip-route-copy">
                    <h3>{route.line}</h3>
                    <p>{route.thought}</p>
                    <dl><div><dt>World</dt><dd>{route.look}</dd></div><div><dt>Why it’s distinct</dt><dd>{route.why}</dd></div></dl>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeStep === 'Brief' && (
            <div className="mip-brief">
              <div className="mip-brief-title">
                <p className="mip-kicker">Working brief / v1.3</p><h3>Colour, without the crisis.</h3>
                <span>Built from 4 sources · {accepted} accepted signals · Route {routeData.find((route) => route.id === selectedRoute)?.number}</span>
              </div>
              {Object.entries(brief).map(([key, value], index) => (
                <label key={key}><span>{String(index + 1).padStart(2, '0')} / {key}</span>
                  <textarea value={value} onChange={(event) => setBrief({ ...brief, [key]: event.target.value })} />
                  <small>↳ {index < 2 ? 'Customer interviews + category scan' : index === 2 ? 'Strategic synthesis' : 'Founder intake + product notes'}</small>
                </label>
              ))}
            </div>
          )}

          {activeStep === 'Share' && (
            <div className="mip-review">
              <div className="mip-review-preview">
                <p className="mip-kicker">Client view · preview</p>
                <h3>{routeData.find((route) => route.id === selectedRoute)?.title}</h3>
                <blockquote>{routeData.find((route) => route.id === selectedRoute)?.line}</blockquote>
                <p>{routeData.find((route) => route.id === selectedRoute)?.thought}</p>
                <button className="mip-primary" onClick={() => setShareOpen(true)}>Open share controls</button>
              </div>
              <div className="mip-comments">
                <h3>Review thread</h3>
                <div className="mip-comment"><span>LM</span><p><strong>Leah · Client</strong>Route 01 feels like us. Can we make the sampling proof more prominent?</p></div>
                {comments.map((entry, index) => <div className="mip-comment" key={index}><span>AJ</span><p><strong>You · just now</strong>{entry}</p></div>)}
                <form onSubmit={(event) => { event.preventDefault(); if (comment.trim()) { setComments([...comments, comment.trim()]); setComment(''); } }}>
                  <label htmlFor="comment">Add a reply</label>
                  <textarea id="comment" value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Write a clear response…" />
                  <button className="mip-primary">Post reply</button>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>

      {critiqueVisible && (
        <aside className="mip-critique" aria-label="Screenshot critique fixture">
          <div className="mip-critique-shot"><span>Screenshot 01</span><i /></div>
          <div><p className="mip-kicker">Visual critique</p><strong>The headline lands. The sample pack disappears.</strong><p>Increase product scale or let the pack interrupt the type.</p></div>
          <button onClick={() => setCritiqueVisible(false)} aria-label="Dismiss critique">×</button>
        </aside>
      )}

      {shareOpen && (
        <div className="mip-modal-wrap" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShareOpen(false); }}>
          <section ref={modalRef} className="mip-modal" role="dialog" aria-modal="true" aria-labelledby="share-title">
            <button className="mip-close" onClick={() => setShareOpen(false)} aria-label="Close">×</button>
            <p className="mip-kicker">Demo simulation</p>
            <h2 id="share-title">Share a focused decision.</h2>
            <p>This preview link is simulated. It demonstrates the client handoff without sending data or connecting an external service.</p>
            <label>Review link<div className="mip-copyline"><input readOnly value={shareLink} /><button onClick={copyShareLink}>{copied ? 'Copied' : 'Copy'}</button></div></label>
            <fieldset><legend>Client can</legend><label><input type="checkbox" defaultChecked /> Comment on the selected route</label><label><input type="checkbox" defaultChecked /> Approve the direction</label><label><input type="checkbox" /> View discarded routes</label></fieldset>
            <button className="mip-primary" onClick={() => { setShareOpen(false); setActiveStep('Share'); }}>Preview client view</button>
          </section>
        </div>
      )}

      <style jsx>{`
        .mip-shell{min-height:100dvh;background:#f4f1e9;color:#171714;font-family:var(--font-ui)}button,input,textarea{font:inherit}.mip-nav{height:72px;border-bottom:1px solid #ccc7ba;display:flex;align-items:center;padding:0 28px;gap:28px;background:#f8f5ed;position:sticky;top:0;z-index:20}.mip-brand{display:flex;align-items:center;gap:10px;border:0;background:none;font-weight:800;font-size:18px;cursor:pointer}.mip-mark{display:grid;place-items:center;background:#171714;color:#fff;width:32px;height:32px;border-radius:50%;font-family:Georgia;font-style:italic}.mip-project{display:flex;align-items:baseline;gap:8px;border-left:1px solid #ccc7ba;padding-left:28px;font-size:13px}.mip-project-label,.mip-eyebrow,.mip-kicker{text-transform:uppercase;letter-spacing:.13em;font-size:10px;font-weight:800;color:#706c62}.mip-live{color:#5e6d56}.mip-live i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#658158;margin-right:4px}.mip-nav-actions{margin-left:auto;display:flex;align-items:center;gap:9px}.mip-primary,.mip-quiet,.mip-step-actions button,.mip-evidence-actions button{border:1px solid #171714;padding:10px 14px;background:#171714;color:#fff;border-radius:3px;font-size:12px;font-weight:700;cursor:pointer}.mip-quiet,.mip-step-actions button,.mip-evidence-actions button{background:transparent;color:#171714}.mip-avatar{width:34px;height:34px;border-radius:50%;border:0;background:#d8a3a9;font-size:11px;font-weight:800}.mip-progress{height:74px;display:grid;grid-template-columns:repeat(6,1fr);position:relative;max-width:900px;margin:auto}.mip-progress-track{position:absolute;height:1px;background:#c9c3b6;left:8%;right:8%;top:27px}.mip-progress button{position:relative;border:0;background:transparent;display:grid;justify-items:center;align-content:start;gap:5px;padding:14px 4px;color:#8a857a;cursor:pointer}.mip-progress button span{width:27px;height:27px;border:1px solid #bab4a7;border-radius:50%;display:grid;place-items:center;background:#f4f1e9;font-size:11px;font-weight:800}.mip-progress button.active span{background:#171714;color:white;border-color:#171714}.mip-progress button.complete span{background:#ced9c8;color:#31402d;border-color:#899b81}.mip-progress small{font-size:10px;font-weight:700}.mip-workspace{border-top:1px solid #ccc7ba;display:grid;grid-template-columns:290px 1fr;min-height:650px}.mip-context{padding:42px 30px;border-right:1px solid #ccc7ba;background:#ece8dd}.mip-context h1{font:500 30px/1.05 var(--font-editorial);letter-spacing:-.03em;margin:14px 0}.mip-context>p:not(.mip-eyebrow){font-size:13px;line-height:1.55;color:#625e56}.mip-context dl{border-top:1px solid #c8c1b3;margin-top:30px}.mip-context dl div{padding:14px 0;border-bottom:1px solid #c8c1b3}.mip-context dt{font-size:9px;text-transform:uppercase;letter-spacing:.12em;color:#777268}.mip-context dd{margin:4px 0 0;font-size:12px;font-weight:700}.mip-signal{margin-top:35px;font-size:10px}.mip-signal strong{float:right}.mip-signal>div{clear:both;background:#d6d0c3;height:5px;margin-top:8px}.mip-signal i{display:block;height:100%;background:#e95f40;transition:width .2s}.mip-stage{padding:36px 44px 80px;min-width:0}.mip-stage-head{display:flex;align-items:end;justify-content:space-between;margin-bottom:28px}.mip-stage-head h2{font:500 42px/1 var(--font-editorial);margin:5px 0}.mip-step-actions{display:flex;gap:8px}.mip-step-actions button:disabled{opacity:.35}.mip-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:18px}.mip-paper{background:#fffdf7;border:1px solid #d1cabd;padding:28px;box-shadow:3px 4px 0 #ded8cc}.mip-paper h3{font:500 28px/1.15 var(--font-editorial);max-width:700px}.mip-paper label,.mip-modal label{display:grid;gap:8px;font-size:11px;font-weight:800;margin-top:22px}.mip-paper textarea,.mip-paper input,.mip-modal input{width:100%;border:1px solid #bdb6a9;background:transparent;padding:12px;resize:vertical}.mip-paper textarea{min-height:90px}.mip-inline-fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}.mip-row{display:flex;justify-content:space-between}.mip-source-list button{width:100%;display:grid;grid-template-columns:26px 1fr auto;text-align:left;gap:10px;align-items:center;padding:17px 0;border:0;border-top:1px solid #d8d1c5;background:transparent}.mip-source-list button span{color:#999287}.mip-source-list button i{font-size:9px;color:#5f7658}.mip-note{font-size:10px;color:#777268}.mip-callout{padding:25px;background:#171714;color:#fff;display:grid;grid-template-columns:130px 1fr 250px;gap:20px;align-items:center;margin-bottom:12px}.mip-callout span{color:#f39b83;font-size:10px;font-weight:800;letter-spacing:.12em}.mip-callout h3{font:500 23px/1.15 var(--font-editorial);margin:0}.mip-callout p{font-size:11px;line-height:1.5;color:#c9c5bc}.mip-evidence-row{border-top:1px solid #c9c3b6;display:grid;grid-template-columns:1fr 200px;padding:22px 0;gap:30px}.mip-evidence-row.ignored{opacity:.65}.mip-quote{display:grid;grid-template-columns:30px 1fr;position:relative}.mip-quote>span{font:40px var(--font-editorial);color:#e95f40}.mip-quote p,.mip-quote textarea{margin:4px 0;font:500 19px/1.35 var(--font-editorial)}.mip-quote textarea{background:#fffdf7;border:1px solid #aaa394;padding:10px;min-height:70px}.mip-quote small{grid-column:2;color:#777268}.mip-evidence-actions{display:flex;gap:5px;align-items:center}.mip-evidence-actions button{padding:7px 9px}.mip-pov{max-width:850px}.mip-strike{border-left:4px solid #e95f40;background:#ebe6da;padding:14px;text-decoration:line-through;color:#777268}.mip-strike span{float:right;text-decoration:none;font-size:9px;color:#a3412d;font-weight:800}.mip-pov blockquote{font:500 48px/1.04 var(--font-editorial);margin:55px 0 25px;letter-spacing:-.035em}.mip-pov blockquote em{color:#e95f40}.mip-pov-copy{font-size:16px;line-height:1.6;max-width:700px}.mip-pov-proof{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #bdb6a9;margin-top:35px}.mip-pov-proof div{padding:20px 20px 0 0}.mip-pov-proof span{font-size:10px;text-transform:uppercase;font-weight:800;color:#e95f40}.mip-pov-proof p{font:500 16px/1.3 var(--font-editorial)}.mip-routes{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}.mip-routes article{background:#fffdf7;border:1px solid #c9c3b6;position:relative;transition:transform .2s}.mip-routes article.selected{outline:3px solid #171714;transform:translateY(-3px)}.mip-route-select{position:absolute;right:10px;top:10px;border:1px solid #171714;background:#fffdf7;padding:7px 9px;font-size:9px;font-weight:800;z-index:1}.mip-route-color{height:170px;padding:18px;display:flex;flex-direction:column;justify-content:space-between}.mip-route-color b{font-size:11px}.mip-route-color strong{font:500 28px var(--font-editorial);max-width:160px}.mip-route-copy{padding:20px}.mip-route-copy h3{font:500 22px/1.15 var(--font-editorial);min-height:75px}.mip-route-copy>p{font-size:12px;line-height:1.5;min-height:90px}.mip-route-copy dl div{border-top:1px solid #d6d0c3;padding:12px 0}.mip-route-copy dt{font-size:9px;text-transform:uppercase;font-weight:800}.mip-route-copy dd{margin:5px 0;font-size:11px;line-height:1.45}.mip-brief{max-width:900px;background:#fffdf7;border:1px solid #c9c3b6;padding:35px}.mip-brief-title{border-bottom:3px solid #171714;padding-bottom:24px}.mip-brief-title h3{font:500 40px/1 var(--font-editorial);margin:8px 0}.mip-brief-title>span{font-size:10px;color:#6d695f}.mip-brief label{display:grid;grid-template-columns:135px 1fr;gap:15px;padding:20px 0;border-bottom:1px solid #d6d0c3}.mip-brief label>span{font-size:9px;text-transform:uppercase;letter-spacing:.1em;font-weight:800}.mip-brief textarea{border:0;background:transparent;resize:vertical;min-height:54px;font:500 17px/1.4 var(--font-editorial)}.mip-brief small{grid-column:2;color:#807b70}.mip-review{display:grid;grid-template-columns:1.1fr .9fr;gap:18px}.mip-review-preview{min-height:450px;background:#e95f40;padding:45px;display:flex;flex-direction:column;align-items:flex-start}.mip-review-preview h3{font-size:13px;text-transform:uppercase;letter-spacing:.1em}.mip-review-preview blockquote{font:500 45px/1.02 var(--font-editorial);margin:60px 0 20px}.mip-review-preview>p:not(.mip-kicker){max-width:500px;line-height:1.5}.mip-review-preview button{margin-top:auto}.mip-comments{background:#fffdf7;border:1px solid #c9c3b6;padding:25px}.mip-comment{display:grid;grid-template-columns:34px 1fr;gap:10px;border-top:1px solid #d8d1c5;padding:16px 0}.mip-comment>span{height:30px;border-radius:50%;background:#d8a3a9;display:grid;place-items:center;font-size:9px;font-weight:800}.mip-comment p{font-size:12px;line-height:1.4;margin:0}.mip-comment strong{display:block;margin-bottom:4px}.mip-comments form label{font-size:10px;font-weight:800}.mip-comments textarea{width:100%;min-height:75px;margin:7px 0;border:1px solid #bbb3a6;padding:10px;background:#f8f5ed}.mip-critique{position:fixed;right:22px;bottom:20px;z-index:10;width:390px;background:#fffdf7;border:1px solid #171714;box-shadow:6px 6px 0 #171714;padding:12px;display:grid;grid-template-columns:88px 1fr 24px;gap:14px}.mip-critique-shot{background:#d9d2c6;position:relative;display:grid;place-items:center;font-size:9px}.mip-critique-shot i{position:absolute;width:34px;height:34px;border:2px solid #e95f40;border-radius:50%}.mip-critique p{font-size:10px;margin:4px 0}.mip-critique strong{font:500 15px var(--font-editorial)}.mip-critique>button,.mip-close{border:0;background:none;font-size:22px;align-self:start;cursor:pointer}.mip-modal-wrap{position:fixed;inset:0;background:#171714bb;z-index:50;display:grid;justify-items:center;align-items:start;padding:5vh 20px;overflow:auto}.mip-modal{width:min(520px,100%);background:#f8f5ed;padding:35px;position:relative}.mip-modal h2{font:500 34px var(--font-editorial)}.mip-modal>p{line-height:1.5}.mip-close{position:absolute;right:18px;top:14px}.mip-copyline{display:grid;grid-template-columns:1fr auto}.mip-copyline button{border:1px solid #171714;background:#171714;color:white;padding:0 14px}.mip-modal fieldset{margin:24px 0;border:1px solid #c9c3b6;display:grid;gap:8px}.mip-modal fieldset label{display:flex;margin:0;font-weight:500}.mip-modal .mip-primary{width:100%}
        @media(max-width:900px){.mip-project-label,.mip-live,.mip-quiet{display:none}.mip-workspace{grid-template-columns:1fr}.mip-context{border-right:0;border-bottom:1px solid #ccc7ba;padding:25px}.mip-context dl{display:none}.mip-stage{padding:28px 20px 100px}.mip-grid,.mip-review{grid-template-columns:1fr}.mip-routes{grid-template-columns:1fr}.mip-callout{grid-template-columns:1fr}.mip-callout p{margin:0}.mip-pov-proof{grid-template-columns:1fr}.mip-progress small{display:none}.mip-stage-head h2{font-size:34px}.mip-critique{left:12px;right:12px;width:auto}.mip-routes article{display:grid;grid-template-columns:180px 1fr}.mip-route-color{height:100%}}@media(max-width:560px){.mip-nav{padding:0 14px}.mip-project{display:none}.mip-brand span:last-child{display:none}.mip-progress{height:58px}.mip-progress button{padding-top:10px}.mip-stage-head{align-items:start}.mip-step-actions button:first-child{display:none}.mip-grid{gap:12px}.mip-paper{padding:20px}.mip-evidence-row{grid-template-columns:1fr}.mip-evidence-actions{justify-content:flex-end}.mip-pov blockquote{font-size:36px}.mip-routes article{display:block}.mip-route-color{height:150px}.mip-brief{padding:22px}.mip-brief label{grid-template-columns:1fr}.mip-brief small{grid-column:1}.mip-review-preview{padding:28px}.mip-review-preview blockquote{font-size:36px}.mip-critique{grid-template-columns:60px 1fr 20px}.mip-critique strong{font-size:13px}}
      `}</style>
    </main>
  );
}