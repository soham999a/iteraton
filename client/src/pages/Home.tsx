import { ArrowRight, ArrowUpRight, Check, CircleHelp, Compass, Heart, Lightbulb, ShieldCheck, Sparkles, UsersRound } from "lucide-react";

const quotients = [
  { code: "IQ", name: "Cognitive", summary: "Reasoning, analysis, and making sense of complexity.", color: "blue", icon: Lightbulb },
  { code: "EQ", name: "Emotional", summary: "Self-awareness, regulation, and understanding others.", color: "coral", icon: Heart },
  { code: "SQ", name: "Social", summary: "Communication, collaboration, and reading context.", color: "lilac", icon: UsersRound },
  { code: "AQ", name: "Adaptive", summary: "Learning agility, resilience, and responding to change.", color: "mint", icon: Compass },
];

const steps = [
  { number: "01", title: "Assess", text: "Complete an age-appropriate, structured assessment." },
  { number: "02", title: "Understand", text: "See the four-quotient profile as one clear picture." },
  { number: "03", title: "Plan", text: "Choose the focus areas that matter most right now." },
  { number: "04", title: "Practice", text: "Build capability through small, real-world actions." },
  { number: "05", title: "Reassess", text: "Notice growth across cycles—not just once." },
];

const pathways = [
  { title: "Analytical growth", text: "Reasoning, structured problem-solving, evidence-based thinking.", color: "blue" },
  { title: "Emotional strength", text: "Self-awareness, regulation, and confidence under pressure.", color: "coral" },
  { title: "Social effectiveness", text: "Communication, collaboration, and people judgement.", color: "lilac" },
  { title: "Adaptive resilience", text: "Responding to setbacks, change, and new challenges.", color: "mint" },
];

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 42 42" role="img" aria-label="NOESIS mark">
      <circle cx="21" cy="21" r="17.5" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".2" />
      <circle cx="21" cy="4.5" r="4.2" fill="#344CCB" />
      <circle cx="37.5" cy="21" r="4.2" fill="#F08876" />
      <circle cx="21" cy="37.5" r="4.2" fill="#72B9A8" />
      <circle cx="4.5" cy="21" r="4.2" fill="#9B8BEA" />
      <circle cx="21" cy="21" r="3.6" fill="currentColor" />
    </svg>
  );
}

function RadarProfile() {
  return (
    <svg className="radar" viewBox="0 0 360 330" role="img" aria-label="Illustrative four-quotient profile with IQ 78, EQ 64, SQ 71, and AQ 58">
      <g className="radar-grid">
        <polygon points="180,45 295,150 180,255 65,150" />
        <polygon points="180,72 266,150 180,228 94,150" />
        <polygon points="180,98 237,150 180,202 123,150" />
        <polygon points="180,124 209,150 180,176 151,150" />
        <line x1="180" y1="150" x2="180" y2="45" />
        <line x1="180" y1="150" x2="295" y2="150" />
        <line x1="180" y1="150" x2="180" y2="255" />
        <line x1="180" y1="150" x2="65" y2="150" />
      </g>
      <polygon className="radar-shape" points="180,68 266,150 180,194 91,150" />
      <circle cx="180" cy="68" r="5" className="radar-dot dot-blue" />
      <circle cx="266" cy="150" r="5" className="radar-dot dot-coral" />
      <circle cx="180" cy="194" r="5" className="radar-dot dot-mint" />
      <circle cx="91" cy="150" r="5" className="radar-dot dot-lilac" />
      <text x="180" y="22" textAnchor="middle">IQ · 78</text>
      <text x="313" y="153" textAnchor="start">EQ · 64</text>
      <text x="180" y="286" textAnchor="middle">AQ · 58</text>
      <text x="47" y="153" textAnchor="end">SQ · 71</text>
    </svg>
  );
}

const faqs = [
  { question: "What is QiDS?", answer: "QiDS (Quadrant Intelligence Development System) is a developmental framework that looks at IQ, EQ, SQ and AQ together for a fuller view of human capability." },
  { question: "Is this an exam or a diagnosis?", answer: "No. NOESIS is a developmental profile—not a board exam, rank, or medical or psychological diagnosis. It is designed to inform learning and growth." },
  { question: "How is this different from a single IQ score?", answer: "A single score can hide the shape of a person. QiDS brings four dimensions together so strengths and focus areas are easier to see and act on." },
  { question: "Who can see my results?", answer: "Results are tied to the account. Sharing a report is a deliberate choice; a teacher sees class context while a learner sees their own result." },
];

export default function Home() {
  return (
    <div className="site-shell">
      <div className="topline"><span className="topline-dot" /> A fuller picture of human potential <span className="topline-divider">·</span> An initiative by Matrix</div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="NOESIS home">
          <BrandMark />
          <span className="brand-word">NOESIS<span className="brand-sub">BY QIDS</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#framework">The framework</a>
          <a href="#journey">How it works</a>
          <a href="#who-its-for">Who it’s for</a>
          <a href="#access">Access</a>
        </nav>
        <a className="button button-small button-dark" href="#access">Explore QiDS <ArrowUpRight size={15} /></a>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> HUMAN INTELLIGENCE, IN FULL</div>
            <h1>See the person<br />beyond a <em>single</em><br /><span>score.</span></h1>
            <p className="hero-lede">A more complete picture of how we think, feel, connect and adapt—with a clear next step for growth.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#access">Begin your assessment <ArrowRight size={17} /></a>
              <a className="text-link" href="#sample">Explore a sample profile <span className="round-arrow"><ArrowRight size={14} /></span></a>
            </div>
            <div className="hero-trust">
              <span><ShieldCheck size={16} /> Developmental, not diagnostic</span>
              <span><span className="trust-spark">✳</span> Four dimensions, one profile</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Illustration of four connected dimensions of human capability">
            <div className="hero-art-glow" />
            <img className="hero-art-image" src="/manus-storage/public/async-images/RWkIRfMDBxddGB889J42Yh/image-1.webp" alt="Abstract four-part sculptural form in cobalt, lilac, mint, and coral" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-label label-iq"><i className="quotient-dot blue" /> Thinking <small>IQ</small></div>
            <div className="hero-label label-eq"><i className="quotient-dot coral" /> Feeling <small>EQ</small></div>
            <div className="hero-label label-sq"><i className="quotient-dot lilac" /> Connecting <small>SQ</small></div>
            <div className="hero-label label-aq"><i className="quotient-dot mint" /> Adapting <small>AQ</small></div>
            <div className="hero-caption"><span className="caption-mark">✳</span><span>Not one number.<br /><strong>A whole person.</strong></span></div>
          </div>
          <div className="hero-bottomline"><span>01 / A DIFFERENT KIND OF MEASURE</span><span>Scroll to discover <span className="scroll-down">↓</span></span></div>
        </section>

        <section className="framework section-wrap" id="framework">
          <div className="section-intro framework-intro">
            <div className="eyebrow"><span className="eyebrow-line" /> THE QIDS FRAMEWORK</div>
            <h2>Four dimensions.<br /><em>One clear picture.</em></h2>
            <p>Capability is never one-dimensional. QiDS brings four complementary areas into view—so the shape of a person is easier to understand.</p>
          </div>
          <div className="quotient-grid">
            {quotients.map(({ code, name, summary, color, icon: Icon }, index) => (
              <article className={`quotient-card ${color}`} key={code}>
                <div className="quotient-card-top"><span className="quotient-number">0{index + 1}</span><span className="quotient-icon"><Icon size={19} strokeWidth={1.7} /></span></div>
                <div className="quotient-code">{code}</div>
                <h3>{name} intelligence</h3>
                <p>{summary}</p>
                <div className="quotient-sweep" aria-hidden="true" />
              </article>
            ))}
          </div>
          <div className="framework-note"><Sparkles size={17} /> Four perspectives, held together—never a single label.</div>
        </section>

        <section className="sample section-wrap" id="sample">
          <div className="sample-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> A SAMPLE OUTPUT</div>
            <h2>See the profile.<br /><em>Not just the number.</em></h2>
            <p>A NOESIS report shows the shape of capability across four quotients—and gives you a practical way forward.</p>
            <div className="sample-insight"><div className="insight-icon"><Sparkles size={17} /></div><div><span>STRENGTH TO BUILD ON</span><strong>Structured reasoning <b>IQ</b></strong></div></div>
            <div className="sample-insight"><div className="insight-icon insight-lilac"><Compass size={17} /></div><div><span>FOCUS FOR WHAT’S NEXT</span><strong>Adaptive resilience <b>AQ</b></strong></div></div>
            <p className="sample-disclaimer">Illustrative sample only · No personal data shown</p>
          </div>
          <div className="report-stage">
            <div className="report-orb" />
            <div className="report-card">
              <div className="report-header"><div><span className="report-overline">NOESIS / SAMPLE REPORT</span><h3>Sample learner profile</h3></div><span className="report-stamp">ILLUSTRATIVE</span></div>
              <div className="report-profile"><div className="report-chart"><RadarProfile /></div><div className="score-list">
                <div><i className="quotient-dot blue" /><span>IQ</span><strong>78</strong></div>
                <div><i className="quotient-dot coral" /><span>EQ</span><strong>64</strong></div>
                <div><i className="quotient-dot lilac" /><span>SQ</span><strong>71</strong></div>
                <div><i className="quotient-dot mint" /><span>AQ</span><strong>58</strong></div>
              </div></div>
              <div className="report-foot"><span><i className="report-foot-dot" /> A fuller picture, built for growth</span><span>01 / 04</span></div>
            </div>
            <div className="report-side-note"><span>✳</span> Example only<br />not a diagnosis</div>
          </div>
        </section>

        <section className="journey section-wrap" id="journey">
          <div className="journey-heading">
            <div>
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> THE DEVELOPMENT CYCLE</div>
              <h2>A baseline is<br />a <em>beginning,</em><br />not a label.</h2>
            </div>
            <p>Insight matters when it leads somewhere. NOESIS turns a starting point into a practical next step—and makes growth visible over time.</p>
          </div>
          <div className="journey-steps">
            {steps.map((step, index) => (
              <article className="journey-step" key={step.number}>
                <div className="step-index"><span>{step.number}</span>{index < steps.length - 1 && <i />}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <div className="journey-note"><span className="journey-note-mark">↗</span><span>Small, guided actions over weeks—not vague advice.</span><a href="#pathways">See what growth can look like <ArrowRight size={15} /></a></div>
        </section>

        <section className="pathways section-wrap" id="pathways">
          <div className="pathways-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> FROM INSIGHT TO ACTION</div><h2>Make room<br />for <em>what’s next.</em></h2></div>
            <p>A profile is a starting place, not a finish line. Focus on what matters now and practise skills in everyday life.</p>
          </div>
          <div className="pathway-grid">
            {pathways.map((item, index) => <article className={`pathway-card ${item.color}`} key={item.title}><span className="pathway-index">0{index + 1} / GROWTH PATHWAY</span><div className="pathway-symbol"><span /></div><h3>{item.title}</h3><p>{item.text}</p><span className="pathway-arrow"><ArrowUpRight size={17} /></span></article>)}
          </div>
          <p className="pathways-footnote">Pathways are illustrative. Real recommendations depend on a person’s profile, age band, and context.</p>
        </section>

        <section className="audiences section-wrap" id="who-its-for">
          <div className="audiences-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> BUILT FOR REAL GROWTH</div><h2>One framework.<br /><em>Real-world use.</em></h2></div><p>Different settings. The same human-first view of capability—and a shared language for progress.</p></div>
          <div className="audience-list">
            <a className="audience-row" href="#access"><span className="audience-id">01 / INDIVIDUAL</span><span className="audience-main"><strong>Personal growth</strong><small>A personal profile, with a clear next step.</small></span><span className="audience-tags">Profile <i /> Roadmap <i /> Growth</span><span className="audience-link"><ArrowUpRight size={20} /></span></a>
            <a className="audience-row" href="#access"><span className="audience-id">02 / SCHOOL</span><span className="audience-main"><strong>Learning together</strong><small>Class baseline and endline growth across a term.</small></span><span className="audience-tags">Baseline <i /> Focus <i /> Endline</span><span className="audience-link"><ArrowUpRight size={20} /></span></a>
            <a className="audience-row" href="#access"><span className="audience-id">03 / INTERVIEW</span><span className="audience-main"><strong>Beyond the résumé</strong><small>Role-readiness and capability evidence in context.</small></span><span className="audience-tags">Context <i /> Behaviour <i /> Capability</span><span className="audience-link"><ArrowUpRight size={20} /></span></a>
          </div>
        </section>

        <section className="responsible section-wrap" id="responsible">
          <div className="responsible-title"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> READ IT RESPONSIBLY</div><h2>Clear.<br /><em>Honest.</em><br />Useful.</h2><p>A NOESIS profile is a development tool. It works best with context, care, and human judgement.</p><a className="responsible-link" href="https://qids.matrka.net/methodology">Read the methodology <ArrowUpRight size={15} /></a></div>
          <div className="responsible-points">
            <article><span className="responsible-num">01</span><div><h3>Developmental, not diagnostic</h3><p>QiDS informs learning and growth. It is not a medical or psychological diagnosis.</p></div><Check size={17} /></article>
            <article><span className="responsible-num">02</span><div><h3>No single-score labels</h3><p>Four quotients together show the shape of capability, not a one-number identity.</p></div><Check size={17} /></article>
            <article><span className="responsible-num">03</span><div><h3>Evidence with human judgement</h3><p>Scores support a conversation. Context, observation, and guidance complete it.</p></div><Check size={17} /></article>
            <article><span className="responsible-num">04</span><div><h3>Private and intentional</h3><p>Results belong to the account. Sharing a report is always a deliberate choice.</p></div><Check size={17} /></article>
          </div>
        </section>

        <section className="access section-wrap" id="access">
          <div className="access-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> ACCESS, AT YOUR PACE</div><h2>Start simple.<br /><em>Grow when ready.</em></h2></div><p>Begin with a free individual assessment. School pilots and deeper programs are rolling out thoughtfully.</p></div>
          <div className="plan-grid">
            <article className="plan-card plan-featured"><div className="plan-top"><span className="plan-status"><i /> AVAILABLE NOW</span><span className="plan-for">FOR INDIVIDUALS</span></div><h3>Free</h3><div className="plan-price">$0 <span>to begin</span></div><p>One thoughtful starting point for personal growth.</p><ul><li><Check size={15} /> 1 assessment cycle</li><li><Check size={15} /> Four-quotient profile</li><li><Check size={15} /> Strengths & focus areas</li><li><Check size={15} /> Summary report</li></ul><a className="button button-primary plan-button" href="https://qids.matrka.net/mode">Begin assessment <ArrowRight size={16} /></a></article>
            <article className="plan-card"><div className="plan-top"><span className="plan-status pilot"><i /> PILOT READY</span><span className="plan-for">FOR SCHOOLS</span></div><h3>School pilot</h3><div className="plan-price plan-price-talk">Let’s talk</div><p>A class-level view of growth across a real term.</p><ul><li><Check size={15} /> Baseline + endline</li><li><Check size={15} /> Teacher class view</li><li><Check size={15} /> Age-appropriate bands</li><li><Check size={15} /> Printable parent one-pager</li></ul><a className="button button-outline plan-button" href="https://qids.matrka.net/school">Explore school access <ArrowRight size={16} /></a></article>
            <article className="plan-card plan-muted"><div className="plan-top"><span className="plan-status upcoming"><i /> IN DEVELOPMENT</span><span className="plan-for">FOR INSTITUTIONS</span></div><h3>Pro / Institution</h3><div className="plan-price plan-price-talk">Coming next</div><p>Deeper programs for sustained development.</p><ul><li><Check size={15} /> Multiple cycles & tracking</li><li><Check size={15} /> Evidence portfolio</li><li><Check size={15} /> Cohorts & analytics</li><li><Check size={15} /> Advanced reporting</li></ul><span className="button button-disabled plan-button">Coming soon</span></article>
          </div>
        </section>

        <section className="faq section-wrap" id="faq">
          <div className="faq-heading"><div className="eyebrow"><span className="eyebrow-line" /> GOOD TO KNOW</div><h2>Questions,<br /><em>answered plainly.</em></h2><p>We believe a tool for growth should be clear about what it can—and cannot—tell you.</p><div className="faq-icon"><CircleHelp size={21} /></div></div>
          <div className="faq-list">{faqs.map((faq, index) => <article className="faq-item" key={faq.question}><span className="faq-number">0{index + 1}</span><div><h3>{faq.question}</h3><p>{faq.answer}</p></div></article>)}</div>
        </section>

        <section className="final-cta section-wrap">
          <div className="final-cta-pattern" aria-hidden="true"><span /><span /><span /><span /></div>
          <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> YOUR NEXT STEP</div>
          <h2>Start with a baseline.<br /><em>Build from there.</em></h2>
          <p>Take a first step. See your four-quotient profile. Know where to grow next.</p>
          <a className="button button-white" href="https://qids.matrka.net/mode">Begin free assessment <ArrowRight size={17} /></a>
          <span className="final-cta-note"><ShieldCheck size={15} /> Private by default · Developmental, not diagnostic</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top"><BrandMark /><span className="brand-word">NOESIS<span className="brand-sub">BY QIDS</span></span></a>
        <div className="footer-center"><span>Powered by QiDS</span><i /> A Matrix Initiative</div>
        <div className="footer-links"><a href="#framework">The framework</a><a href="#responsible">Methodology</a><a href="#faq">FAQs</a></div>
        <span className="footer-copyright">© 2026 NOESIS</span>
      </footer>
    </div>
  );
}
