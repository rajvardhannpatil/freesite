import { useEffect, useState } from 'react'
import './index.css'
import anxicityImg from './assets/anxicity.jpg'
import negativityImg from './assets/negativity.jpg'
import overthinkingImg from './assets/overthinking.jpg'
import stressImg from './assets/stress.jpg'
import masteryImg from './assets/mastery.png'
import handsImg from './assets/hands.png'
import healthcareImg from './assets/healthcare.png'
import betterHealthImg from './assets/better-health.png'
import calImg from './assets/calendar.png'
import clockImg from './assets/clock.png'
import monitorImg from './assets/monitor.png'
import fearImg from './assets/fear.png'
import brainImg from './assets/brain2.png'
import masteryIconImg from './assets/mastery.png'
import selfConfidenceImg from './assets/self-confidence.png'
import balanceImg from './assets/balance.png'
import selfConfidence2Img from './assets/self-confidence2.png'
import bookImg from './assets/book.png'
import lungsImg from './assets/lungs.png'
import bicepsImg from './assets/biceps.png'
import lotusImg from './assets/lotus.png'
import logoImg from './assets/logo.png'
import checkImg from './assets/check.png'
import whatsappImg from './assets/whatsapp.png'
import stomachImg from './assets/stomach.png'
import ebookImg from './assets/ebook.jpg'

/* ── Scroll reveal ── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.fu')
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') }),
      { threshold: 0.1 }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ═══════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════ */
function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <nav className="navbar">
        <div className="wrap nav-in">
          <a href="#" className="nav-logo" id="nav-logo">
            <div className="nav-logo-icon"><img src={logoImg} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} /></div>
            <div>
              <strong>Dr. Akash Dongale BNYS</strong>
              <span>Naturopathy · Holistic Health</span>
            </div>
          </a>
          <ul className="nav-links">
            <li><a href="#s5" id="nav-s5">Workshop</a></li>
            <li><a href="#s4" id="nav-s4">अनुभव</a></li>
            <li><a href="#s3" id="nav-s3">Live Session</a></li>
            <li><a href="#s2" id="nav-s2">Doctor</a></li>
            <li><a href="#s1" id="nav-s1">एक प्रश्न</a></li>
          </ul>
          <a href="https://chat.whatsapp.com/HZS1AqCN3SwIRJRCVajHZ6?s=cl&p=a&ilr=4" target="_blank" rel="noopener noreferrer" id="nav-cta" className="nav-btn">👉 Join Free Workshop</a>
          <button className="nav-ham" id="nav-ham" onClick={() => setOpen(!open)} aria-label="menu">
            <span style={{ transform: open ? 'rotate(45deg) translateY(7px)' : 'none' }} />
            <span style={{ opacity: open ? 0 : 1 }} />
            <span style={{ transform: open ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
          </button>
        </div>
      </nav>
      <div className={`mob-menu ${open ? 'on' : ''}`}>
        <a href="#s5" onClick={() => setOpen(false)} id="mob-s5">🧘 Workshop</a>
        <a href="#s4" onClick={() => setOpen(false)} id="mob-s4">तुम्ही हे अनुभवत आहात का?</a>
        <a href="#s3" onClick={() => setOpen(false)} id="mob-s3">📚 Live Session</a>
        <a href="#s2" onClick={() => setOpen(false)} id="mob-s2">👨‍⚕️ Doctor</a>
        <a href="#s1" onClick={() => setOpen(false)} id="mob-s1">एक प्रश्न स्वत:ला विचारा</a>
        <a href="https://chat.whatsapp.com/HZS1AqCN3SwIRJRCVajHZ6?s=cl&p=a&ilr=4" target="_blank" rel="noopener noreferrer" className="mob-cta" id="mob-cta">👉 Join Free Workshop</a>
      </div>
    </>
  )
}

import diagramImg from './assets/diagram.png'
import flashImg from './assets/flash.png'
import brainS1Img from './assets/brain.png'
import heartImg from './assets/heart.png'

/* ═══════════════════════════════════════════
   SECTION 1 — "एक प्रश्न स्वत:ला विचारा..?"
═══════════════════════════════════════════ */
function S1() {
  const iconStyle = { width: '22px', height: '22px', objectFit: 'contain', filter: 'brightness(0) invert(1)' };

  const benefits = [
    { icon: <img src={flashImg} alt="Energy" style={iconStyle} />, text: 'सकाळी नवीन ऊर्जा आणि उत्साहाने सुरुवात' },
    { icon: <img src={brainImg} alt="Brain" style={iconStyle} />, text: 'विचारांवर नियंत्रण आहे' },
    { icon: <img src={heartImg} alt="Heart" style={iconStyle} />, text: 'मन शांत, आत्मविश्वास वाढला आहे' },
    { icon: <img src={diagramImg} alt="Diagram" style={iconStyle} />, text: 'सकारात्मक ऊर्जा अनुभवत आहात' },
    { icon: <img src={masteryImg} alt="Mastery" style={iconStyle} />, text: 'स्वत:ला Heal करण्याची नैसर्गिक शक्ती activate होतीये' },
  ]
  return (
    <section className="s1" id="s1">
      <div className="wrap">
        <div className="s1-grid">

          {/* LEFT */}
          <div>
            <div className="s1-qheader">
              <div className="q-bubble">?</div>
              <h1>एक प्रश्न स्वत:ला विचारा..?</h1>
            </div>
            <div className="stress-card">
              <div className="stress-icons">
                <img src={fearImg} alt="Fear/Stress" style={{ width: '44px', height: '44px', objectFit: 'contain', flexShrink: 0, filter: 'brightness(0) saturate(100%) invert(19%) sepia(21%) saturate(1637%) hue-rotate(69deg) brightness(97%) contrast(93%)' }} />
              </div>
              <p>
                Stress, Anxiety, खराब झोप, थकवा, निराशा पोटाच्या तक्रारी आणि Negative Thinking यामध्ये अजून किती दिवस अडकून राहायचे आहे ?
              </p>
            </div>
            <div className="peace-card">
              <div className="picon">
                <img src={masteryImg} alt="Mastery/Peace" style={{ width: '48px', height: '48px', objectFit: 'contain', flexShrink: 0, filter: 'brightness(0) saturate(100%) invert(19%) sepia(21%) saturate(1637%) hue-rotate(69deg) brightness(97%) contrast(93%)' }} />
              </div>
              <p>
                तुमच्या मनाला शांतता, शरीराला ऊर्जा आणि जीवनात सकारात्मक परिवर्तनाची सुरुवात आजच करा.
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ transitionDelay: '100ms' }}>
            <div className="imagine-sep"><span>🌱</span> कल्पना करा... <span>🌱</span></div>
            {benefits.map((b, i) => (
              <div className="benefit-pill" key={i}>
                <div className="bp-icon">{b.icon}</div>
                <span>{b.text}</span>
              </div>
            ))}
            <div className="mot-badge">
              <div className="star">★</div>
              <p>हे फक्त Motivation नाही...<br />हा एक अनुभव आहे.</p>
            </div>
            <div className="join-cta-row">
              <div className="orange-check"><img src={checkImg} alt="Check" style={{ width: '22px', height: '22px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} /></div>
              <p>हा Great workshop joining साठी खालील join now वरती click करा आणि सहभागी व्हा</p>
            </div>

            <div style={{ padding: '0 10px', marginBottom: '24px' }}>
              <a href="https://chat.whatsapp.com/HZS1AqCN3SwIRJRCVajHZ6?s=cl&p=a&ilr=4" target="_blank" rel="noopener noreferrer" className="btn-wa">
                <div className="wa-circle">
                  <img src={whatsappImg} alt="WhatsApp" style={{ width: '22px', height: '22px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
                </div>
                Join Now
              </a>
            </div>

            <div className="thankyou">thank you</div>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   SECTION 2 — Doctor & Registration
═══════════════════════════════════════════ */
import doctorImg from './assets/doctor.jpg'

function S2() {
  return (
    <section className="s2" id="s2">
      <div className="wrap">
        <div className="s2-grid">

          {/* LEFT — Doctor */}
          <div className="fu" style={{ textAlign: 'center' }}>
            <div className="doc-photo-wrap">
              <span className="doc-leaf left">🌿</span>
              <div className="doc-photo">
                <img src={doctorImg} alt="Dr. Akash Dongale" />
              </div>
              <span className="doc-leaf right">🌿</span>
            </div>
            <div className="guidance-lbl">
              <span className="guidance-icon"></span> Conducted By
            </div>
            <h2 className="doc-name">Dr. Akash Dongale BNYS</h2>
            <p className="doc-title">
              Naturopathy &amp; Holistic Health Consultant,<br />
              Integrate wellness coach.
            </p>
            <div className="doc-contact">
              Contact - 📞9307631817, healholiswellness@gmail.com
            </div>
            <div className="doc-mission">
              <div className="doc-mission-icon-wrap">
                <img src={betterHealthImg} alt="Better Health" className="doc-mission-icon" />
              </div>
              <p>
                लोकांना त्यांच्या शरीर, मन आणि जीवनशैलीमध्ये सकारान्मक बदल
                घडवण्यासाठी मदत करणे, तसेच नैसर्गिक पद्धतींनी निरोगी आणि संतुलित
                जीवन जगण्यासाठी मार्गदर्शन करणे.
              </p>
              <span className="doc-mission-leaf">🌿</span>
            </div>
          </div>

          {/* RIGHT — Registration */}
          <div className="fu" style={{ transitionDelay: '110ms' }}>
            <div className="session-card">
              <div className="session-body">
                <div className="srow">
                  <div className="srow-icon-wrap">
                    <img src={calImg} alt="Date" />
                  </div>
                  <span className="srow-text">Date:- <span style={{ color: 'var(--or)' }}>18 July 2026</span></span>
                </div>
                <div className="srow">
                  <div className="srow-icon-wrap">
                    <img src={clockImg} alt="Time" />
                  </div>
                  <span className="srow-text">Time: <span style={{ color: 'var(--or)' }}>8 to 10 PM</span></span>
                </div>
                <div className="srow">
                  <div className="srow-icon-wrap">
                    <img src={monitorImg} alt="Online" />
                  </div>
                  <span className="srow-text">Online Live session<br />(on Zoom)</span>
                </div>
              </div>
            </div>

            <div className="offer-header">
              <div className="gift-icon-wrap">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 12 20 22 4 22 4 12"></polyline>
                  <rect x="2" y="7" width="20" height="5"></rect>
                  <line x1="12" y1="22" x2="12" y2="7"></line>
                  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
                  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
                </svg>
              </div>
              <p>
                आजची Special Invitation offer
                <span className="sparkle">✨</span>
              </p>
            </div>

            <div className="price-box">
              <div className="price-row">
                <div className="pr-label">
                  Regular fee
                  <small>(मूळ किंमत)</small>
                </div>
                <div className="tag-199"><span className="strikethrough">₹199/-</span></div>
              </div>
              <div className="price-row">
                <div className="pr-label">
                  पण आज तुमच्यासाठी:
                  <small>100% FREE मध्ये सहभागी व्हा</small>
                </div>
                <div className="tag-free">FREE</div>
              </div>
            </div>

            <div className="seats-bar">
              <div className="seats-icon-left">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#437a28" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12,12c2.21,0,4-1.79,4-4s-1.79-4-4-4S8,5.79,8,8S9.79,12,12,12z M12,14c-2.67,0-8,1.34-8,4v2h16v-2C20,15.34,14.67,14,12,14z" />
                  <path d="M18,11c1.66,0,3-1.34,3-3s-1.34-3-3-3s-3,1.34-3,3S16.34,11,18,11z M18,13c-1.07,0-2.48,0.33-4,1.03C15.26,15.11,16,16.48,16,18v2h6v-2C22,15.34,19.34,13,18,13z" />
                  <path d="M6,11c1.66,0,3-1.34,3-3S7.66,5,6,5S3,6.34,3,8S4.34,11,6,11z M6,13C4.66,13,2,15.34,2,18v2h6v-2c0-1.52,0.74-2.89,2-3.97C8.48,13.33,7.07,13,6,13z" />
                </svg>
              </div>
              <p>
                Limited Seats available
                <br />
                <span>(मर्यादित जागा उपलब्ध)</span>
              </p>
            </div>

            <div className="bonus-box fu">
              <img src={ebookImg} alt="Natural healing guide e-book" style={{ width: '100px', height: '140px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0 }} />
              <p>
                आता join करणार्यांना मिळेल एक
                <span className="highlight">Natural healing guide e-book</span>
                <span className="sub">(Special bonus)</span>
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   SECTION 3 — "या 2 तासाच्या Live Session मध्ये तुम्ही शिकाल:"
═══════════════════════════════════════════ */
function S3() {
  const items = [
    {
      img: brainImg, cls: 'b1', whiteIcon: true,
      title: 'Stress Anxiety Release Techniques',
      sub: '(मनावरील ताण, चिंता कमी करण्याचे मार्ग)',
    },
    {
      img: masteryIconImg, cls: 'b2', whiteIcon: true,
      title: 'Deep Relaxation Experience',
      sub: '(शरीर आणि मनाला खोल शांततेचा अनुभव)',
    },
    {
      img: selfConfidenceImg, cls: 'b3',
      title: 'Positive Energy Activation',
      sub: '(सकारात्मक विचार, नकारात्मक विचारांपासून अंतर)',
    },
    {
      img: balanceImg, cls: 'b4',
      title: 'Emotional Balance',
      sub: '(मानसिक - भावनिक संतुलन )',
    },
    {
      img: selfConfidence2Img, cls: 'b5',
      title: 'Self-Healing Activation',
      sub: '(स्वत:तील नैसर्गिक ऊर्जा शक्तीशी connect होण्याचा सराव)',
    },
    {
      img: bookImg, cls: 'b6',
      title: 'Holistic Practical Guidance',
      sub: '(समग्र आरोग्य मार्गदर्शन )',
    },
    {
      img: stomachImg, cls: 'b7',
      title: 'Gut health balance',
      sub: '( पोटाच्या तक्रारी निवारण उपाय )',
    },
  ]
  return (
    <section className="s3" id="s3">
      <div className="wrap">
        <div className="s3-grid">

          {/* 1. First section — Title */}
          <div className="fu">
            <div className="s3-title-box">
              <h2>या 2 तासाच्या Live Session<br />मध्ये तुम्ही शिकाल:</h2>
            </div>
          </div>

          {/* 2. Second section — 6 items */}
          <div className="s3-items-wrap">
            {items.map((it, i) => (
              <div className="learn-item fu" key={i} style={{ transitionDelay: `${i * 70}ms` }}>
                <div className={`li-icon ${it.cls}`}><img src={it.img} alt={it.title} style={{ width: '28px', height: '28px', objectFit: 'contain', filter: it.whiteIcon ? 'brightness(0) invert(1)' : 'none' }} /></div>
                <div className="li-text">
                  <h3>{it.title}</h3>
                  <p>{it.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 3. Third section — Extras */}
          <div className="fu">
            <div className="no-exp-box">
              <p>
                कोणताही पूर्व अनुभव आवश्यक नाही.<br />
                <strong>Beginners आणि Experienced दोघांसाठी योग्य.</strong>
              </p>
            </div>

            <div className="combined-hour-box">
              <div className="ch-row-1">
                <div className="hour-ring">
                  <span className="hr-num">2</span>
                  <span className="hr-lbl">HOUR</span>
                </div>
                <p>
                  स्वत:साठी फक्त 2 तास द्या...<br />
                  कारण शांत मन = चांगले आरोग्य<br />
                  हा अनुभव तुम्हाला मदत करेल:
                </p>
              </div>
              <div className="ch-row-2">
                <img src={healthcareImg} alt="Healthcare" style={{ width: '48px', height: '48px', objectFit: 'contain', flexShrink: 0 }} />
                <p>
                  एका सुंदर ऊर्जादायी आरोग्यमय जीवन प्रवासासाठी व
                  जीवनात सकारात्मक बदलाच्या आनंद अनुभवण्यासाठी
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   SECTION 4 — "तुम्ही हे अनुभवत आहात का?"
═══════════════════════════════════════════ */
function S4() {
  const symptoms = [
    <><span style={{ fontWeight: 700 }}>Disturbed sleep, Insomina</span><br /><span style={{ fontSize: '0.85em', opacity: 0.85 }}>(झोपेच्या तक्रारी जाणवतात)</span></>,
    <><span style={{ fontWeight: 700 }}>Overthinking</span><br /><span style={{ fontSize: '0.85em', opacity: 0.85 }}>(सतत अति विचार येतात)</span></>,
    <><span style={{ fontWeight: 700 }}>Restlessness</span><br /><span style={{ fontSize: '0.85em', opacity: 0.85 }}>(मन शांत राहत नाही)</span></>,
    <><span style={{ fontWeight: 700 }}>Stress, Anxiety</span><br /><span style={{ fontSize: '0.85em', opacity: 0.85 }}>(ताण- तणाव अति चिंता होते)</span></>,
    <><span style={{ fontWeight: 700 }}>Irritation, Feeling uneasy</span><br /><span style={{ fontSize: '0.85em', opacity: 0.85 }}>(मन अस्वस्थ व बेचैन, चिडचिड)</span></>,
    <><span style={{ fontWeight: 700 }}>Low energy, loss interest</span><br /><span style={{ fontSize: '0.85em', opacity: 0.85 }}>(अचानक थकवा उत्साह न वाटणे)</span></>,
    <><span style={{ fontWeight: 700 }}>Indigestion, Constipation</span><br /><span style={{ fontSize: '0.85em', opacity: 0.85 }}>(पोटाच्या समस्या, acidity, gas)</span></>,
    <><span style={{ fontWeight: 700 }}>Low confidence, motivation</span><br /><span style={{ fontSize: '0.85em', opacity: 0.85 }}>(आत्मविश्वास, प्रेरणा कमी होणे)</span></>,
    <><span style={{ fontWeight: 700 }}>Negative thoughts</span><br /><span style={{ fontSize: '0.85em', opacity: 0.85 }}>(नकोते नकारात्मक विचार येतात)</span></>
  ]
  return (
    <section className="s4" id="s4">
      <div className="wrap">
        <div className="s4-grid">

          {/* LEFT — Checklist */}
          <div className="fu">
            <div className="s4-title">
              <span>🌿</span>
              <h2>तुम्ही हे अनुभवत आहात का?</h2>
            </div>
            <div className="checklist">
              {symptoms.map((s, i) => (
                <div className="cl-item" key={i}>
                  <div className="cl-check">✓</div>
                  <span>{s}</span>
                </div>
              ))}
            </div>
            <div className="ifyes">
              <div className="ifyes-icon">
                <img src={masteryImg} alt="Meditation" style={{ width: '26px', height: '26px', objectFit: 'contain' }} />
              </div>
              <p><span style={{ whiteSpace: 'nowrap' }}>जर हो... तर हा विशेष session</span><br />तुमच्यासाठी आहे.</p>
            </div>
          </div>

          {/* RIGHT — Reset + Heal + Gift */}
          <div className="fu" style={{ transitionDelay: '110ms' }}>
            <div className="reset-card" style={{ padding: '10px 14px', background: 'linear-gradient(135deg, #eff8db, #e1f4c7)', textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '4px' }}>
                <span style={{ fontSize: '1.3rem', transform: 'rotate(-25deg)', display: 'inline-block' }}>🌿</span>
                <div className="reset-icon" style={{ background: '#b44618', width: '50px', height: '50px', border: '2px solid #fff', margin: '0', boxShadow: '0 3px 8px rgba(180, 70, 24, 0.3)' }}>
                  <img src={masteryImg} alt="Mastery" style={{ width: '30px', height: '30px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
                </div>
                <span style={{ fontSize: '1.3rem', transform: 'rotate(25deg) scaleX(-1)', display: 'inline-block' }}>🌿</span>
              </div>
              <p style={{ fontWeight: 700, fontSize: '0.9rem', color: '#112208', marginBottom: '-2px' }}>तुमच्या</p>
              <p style={{ fontWeight: 900, fontSize: '1.15rem', color: '#0d401a', marginBottom: '8px', letterSpacing: '0.2px' }}>Mind व body ला</p>
              <div style={{ background: '#7ba643', color: '#fff', fontSize: '0.95rem', fontWeight: 800, padding: '5px 18px', borderRadius: '30px', display: 'inline-block', boxShadow: '0 2px 6px rgba(123, 166, 67, 0.3)' }}>एकदा Reset ची गरज आहे.</div>
            </div>
            <div className="heal-box" style={{ padding: '16px 14px', background: '#fdfceb', borderRadius: '14px', border: '1.5px solid #eae2b5', textAlign: 'center', overflow: 'hidden', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <p style={{ fontWeight: 800, fontSize: 'clamp(0.75rem, 4.2vw, 1.1rem)', color: '#162808', margin: 0 }}>मनाला शांत करण्यासाठी आणि स्वत:च्या</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '16px' }}>
                <div style={{ width: '48px', height: '48px', background: '#faeec8', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid #f0dca0' }}>
                  <img src={masteryImg} alt="Mastery" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
                </div>

                <div style={{ padding: '0 6px', borderLeft: '1.5px solid #e2d8a4', borderRight: '1.5px solid #e2d8a4', flex: 1 }}>
                  <p style={{ fontWeight: 800, fontSize: '1.05rem', color: '#16361a', marginBottom: '2px' }}>आतली</p>
                  <p style={{ fontWeight: 800, fontSize: '0.9rem', color: '#16361a', margin: 0, lineHeight: 1.2 }}>Natural Healing Energy</p>
                </div>

                <div style={{ width: '48px', height: '48px', background: '#faeec8', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid #f0dca0' }}>
                  <img src={handsImg} alt="Hands" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
                </div>
              </div>

              <p style={{ fontWeight: 800, fontSize: 'clamp(0.7rem, 3.8vw, 1.05rem)', color: '#112208', margin: 0, padding: '0 4px', wordBreak: 'keep-all' }}>जागृत करण्यासाठी तयार केले आहे हा खास workshop.</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', background: '#ffeeb5', border: '1.5px solid #f5d173', borderRadius: '10px', padding: '8px 12px', gap: '12px', marginBottom: '14px' }}>
              <div style={{ width: '44px', height: '44px', background: '#f57425', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 2px 6px rgba(245, 116, 37, 0.3)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '22px', height: '22px' }}>
                  <polyline points="20 12 20 22 4 22 4 12"></polyline>
                  <rect x="2" y="7" width="20" height="5"></rect>
                  <line x1="12" y1="22" x2="12" y2="7"></line>
                  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
                  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
                </svg>
              </div>
              <div style={{ flex: 1, paddingRight: '8px', overflow: 'hidden' }}>
                <p style={{ fontWeight: 800, fontSize: 'clamp(0.85rem, 4vw, 1.05rem)', color: '#16361a', margin: 0, lineHeight: 1.5, textAlign: 'center' }}>
                  <span style={{ whiteSpace: 'nowrap' }}>हा अनुभव एकदा घेऊन तर बघा,</span><br />
                  <span style={{ whiteSpace: 'nowrap' }}>तो पण अगदी मोफत.</span>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
      <span className="leaf leaf-bl">🌿</span>
      <span className="leaf leaf-br">🌿</span>
    </section>
  )
}

/* ═══════════════════════════════════════════
   SECTION 5 — "तुमचे मन सतत विचारांनी भरलेले व confused आहे का?"
═══════════════════════════════════════════ */
function S5() {
  const people = [
    { img: stressImg, label: 'Stress' },
    { img: anxicityImg, label: 'Anxiety' },
    { img: overthinkingImg, label: 'Overthinking' },
    { img: negativityImg, label: 'Negativity' },
  ]
  const bcols = [
    {
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" /><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" /></svg>,
      label: <>मन:शांती<br />वाढवा</>
    },
    {
      icon: <div style={{ width: '28px', height: '28px', backgroundColor: 'currentColor', WebkitMask: `url(${masteryImg}) no-repeat center / contain`, mask: `url(${masteryImg}) no-repeat center / contain` }} />,
      label: <>ऊर्जेचा<br />समतोल<br />साधा</>
    },
    {
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>,
      label: <>स्वत:शी<br />नाते दृढ<br />करा</>
    },
    {
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c-3-6-7-7-9-7 4 0 7 2 9 7ZM12 22c3-6 7-7 9-7-4 0-7 2-9 7ZM12 22v-5m0 5c-1-5-4-9-7-11 4-1 8 0 10 3M12 22c1-5 4-9 7-11-4-1-8 0-10 3M12 17v-5" /></svg>,
      label: <>आनंद<br />आणि<br />शांती<br />अनुभवा</>
    },
  ]
  return (
    <section className="s5" id="s5">
      <span className="leaf leaf-tl">🌿</span>
      <span className="leaf leaf-tr">🌿</span>
      <div className="wrap">
        <div className="s5-inner">

          <h2 className="confused-title fu">
            तुमचे मन सतत विचारांनी भरलेले व confused आहे का ?
          </h2>
          <h3 className="confused-sub fu" style={{ transitionDelay: '40ms' }}>
            पोटाच्या पचनाच्या समस्या जाणवत आहेत का?
          </h3>

          <div className="people-row fu" style={{ transitionDelay: '80ms' }}>
            {people.map((p, i) => (
              <div className="person-item" key={i}>
                <div className="person-avatar">
                  <img src={p.img} alt={p.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span>{p.label}</span>
              </div>
            ))}
          </div>

          <p className="calm-text fu" style={{ transitionDelay: '120ms' }}>
            आणि मानसिक थकवा कमी करुन मनाला शांतता देण्याचा अनुभव घ्या.
          </p>

          <div className="hour-give fu" style={{ transitionDelay: '150ms' }}>
            <div className="hour-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 12 20 22 4 22 4 12"></polyline>
                <rect x="2" y="7" width="20" height="5"></rect>
                <line x1="12" y1="22" x2="12" y2="7"></line>
                <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
                <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
              </svg>
            </div>
            <p>फक्त स्वत:साठी दोन तास द्या<br />आणि जॉईन करा</p>
          </div>

          <div className="workshop-box fu" style={{ transitionDelay: '180ms' }}>
            <div className="free-live-row">
              <div className="free-live-inner">
                <div className="badge-free">FREE</div>
                <div className="badge-live"><div className="live-dot" /> LIVE</div>
              </div>
            </div>
            <p className="wk-main">POWERFUL WORKSHOP ON</p>
            <div className="wk-sub">
              Self healing energy Activation
            </div>
            <p className="wk-sub-marathi">शरीरातील नैसर्गिक उपचार शक्ती ऍक्टिवेशन</p>
            <p className="wk-aani"><span>आणि</span></p>
            <div className="wk-guided">
              <div className="wk-guided-icon">
                <img src={masteryImg} alt="Guided Meditation" style={{ width: '24px', height: '24px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
              </div>
              <div>
                <p>Special Guided&nbsp;Healing<br />Meditation Session</p>
                <p style={{ fontSize: '0.85rem', color: '#162808', marginTop: '4px', fontWeight: 700 }}>मार्गदर्शीत विशेष ध्यन सत्र</p>
              </div>
            </div>
            <div className="benefit-cols">
              {bcols.map((b, i) => (
                <div className="bc-item" key={i}>
                  <span className="bc-icon">{b.icon}</span>
                  <span>{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="book-banner fu" style={{ transitionDelay: '200ms' }}>
            <div className="bb-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
              </svg>
            </div>
            <p>तुमची फ्री Seat आताच बुक करा</p>
          </div>



        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-g">
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, background: 'var(--gmi)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>🌿</div>
              <strong style={{ fontSize: '.92rem', color: '#fff' }}>Dr. Akash Dongale BNYS</strong>
            </div>
            <p>
              Naturopathy &amp; Holistic Health Consultant. स्वत:साठी फक्त 2 तास द्या —
              कारण शांत मन = चांगले आरोग्य.
            </p>
          </div>
          <div className="footer-col">
            <h4>Sections</h4>
            <a href="#s5" id="f-s5">Workshop</a>
            <a href="#s4" id="f-s4">अनुभव</a>
            <a href="#s3" id="f-s3">Live Session</a>
            <a href="#s2" id="f-s2">Doctor</a>
            <a href="#s1" id="f-s1">एक प्रश्न</a>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <a href="https://chat.whatsapp.com/HZS1AqCN3SwIRJRCVajHZ6?s=cl&p=a&ilr=4" target="_blank" rel="noopener noreferrer" id="f-wa">WhatsApp Group</a>
            <a href="#s5" id="f-reg">Register Free</a>
          </div>
        </div>
        <div className="footer-bottom">
          © 2025 Dr. Akash Dongale BNYS · Naturopathy &amp; Holistic Health · All rights reserved.
        </div>
      </div>
    </footer>
  )
}

/* ═══════════════════════════════════════════
   RUNNING LINE COMPONENT
═══════════════════════════════════════════ */
function RunningLine() {
  const text = "Limited Time Free joining • Limited seats available •";
  return (
    <div className="running-line">
      <div className="running-track">
        <span>✨ {text}</span>
        <span>✨ {text}</span>
        <span>✨ {text}</span>
        <span>✨ {text}</span>
        <span>✨ {text}</span>
        <span>✨ {text}</span>
        <span>✨ {text}</span>
        <span>✨ {text}</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════ */
export default function App() {
  useReveal()
  return (
    <>
      <Navbar />
      <main>
        <S5 />
        <RunningLine />
        <S4 />
        <RunningLine />
        <S3 />
        <RunningLine />
        <S2 />
        <RunningLine />
        <S1 />
        <RunningLine />
      </main>
      {/* Floating WhatsApp — mobile only */}
      <div className="float-wa">
        <a href="https://chat.whatsapp.com/HZS1AqCN3SwIRJRCVajHZ6?s=cl&p=a&ilr=4" target="_blank" rel="noopener noreferrer" id="float-wa-btn" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <img src={whatsappImg} alt="WhatsApp" style={{ width: '22px', height: '22px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
          Join Free Workshop Group
        </a>
      </div>
    </>
  )
}
