import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BotanicalCorner, JasmineArt, KalashArt, BanglesArt, LotusArt, SwingArt, MangoLeavesArt, SareeArt } from './components/Ornaments.jsx';

const MAP_URL = 'https://maps.app.goo.gl/mddi6trgPWJYNg2u7?g_st=ic';
const EVENT_START = new Date('2026-12-25T10:30:00+05:30');
const EVENT_DATE = '2026-12-25';

const copy = {
  en: {
    nav: ['Welcome', 'Invitation', 'The day', 'Blessings'],
    shubham: 'శుభమస్తు',
    welcomeLine: 'A joyful family celebration',
    cordially: 'You are warmly invited to celebrate',
    ceremonyOf: 'SEEMANTHAM FUNCTION OF',
    together: 'Together with her husband,',
    hostBy: 'With love and regards,',
    open: 'Open invitation',
    tap: 'Tap the golden seal to open',
    scroll: 'Scroll to explore',
    invitationTitle: 'A Little Miracle, A Lifetime of Love',
    invitationBody: 'A precious new chapter is unfolding. With hearts full of joy, we invite you to join our family as we celebrate Likhitha and the beautiful journey of motherhood. Your presence, affection and blessings will make this day truly special.',
    traditional: 'A note from our family',
    cardLead: 'Likhitha',
    achyuthWife: 'Wife of Achyuth',
    seemantham: 'Seemantham ceremony',
    date: '25 December 2026',
    time: 'Time: 10:30 AM onwards',
    venueTel: 'Venue: Banquet Hall A/C, 3rd Floor, Hotel Prime Land, Railway Station Premises, Kurnool.',
    lunch: 'Lunch / Vindhu: 1:00 PM',
    blessedBy: 'With love and regards,',
    detailsTitle: 'A Day Filled With Blessings',
    detailsIntro: 'Please join us for a morning of tradition, family and joyful new beginnings.',
    dateLabel: 'Date',
    ceremonyLabel: 'Ceremony begins',
    lunchLabel: 'Lunch / Vindhu',
    countdownTitle: 'The celebration begins in',
    days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds',
    today: 'The celebration is here!',
    timeline: 'The morning',
    timelineOne: '10:30 AM', timelineOneText: 'Seemantham ceremony begins',
    timelineTwo: '1:00 PM', timelineTwoText: 'Lunch and togetherness',
    venueTitle: 'A Place to Gather',
    venueName: 'HOTEL PRIME LAND',
    hall: 'BANQUET HALL A/C · 3RD FLOOR',
    address: 'Railway Station Premises, Kurnool, Andhra Pradesh.',
    directions: 'Get directions',
    addCalendar: 'Add to calendar',
    celebrationTitle: 'Celebrating a Beautiful New Beginning',
    celebrationBody: 'Seemantham is a gathering of love: a moment to surround the mother-to-be with music, flowers, traditional blessings and the warmth of family. Every little detail carries a wish for happiness, well-being and a bright new chapter.',
    jasmine: 'Jasmine', jasmineText: 'Fragrant flowers and gentle festive beauty.',
    bangles: 'Bangles', banglesText: 'A symbol of joy, music and auspicious beginnings.',
    kalash: 'Kalasham', kalashText: 'A traditional symbol of abundance and blessings.',
    mangoLeaves: 'Mango leaves', mangoLeavesText: 'A welcoming torana for an auspicious celebration.',
    saree: 'Silk saree', sareeText: 'Traditional silk and heirloom-inspired festive details.',
    lotus: 'Lotus & flowers', lotusText: 'A floral wish for grace and a beautiful beginning.',
    swing: 'A festive setting', swingText: 'A warm gathering, lovingly adorned for the occasion.',
    blessingsTitle: 'With Love and Blessings',
    blessingsBody: 'Your presence and blessings will make this special occasion even more memorable. We warmly invite you and your family to join us in celebrating this beautiful milestone.',
    hosts: 'Your hosts',
    hostOne: 'K. Vijaya Lalitha', hostTwo: 'AVS Purushotham Rao',
    hostsNote: 'With affection, prayers and heartfelt wishes,',
    rsvpTitle: "We Can't Wait to Celebrate With You!",
    rsvpBody: 'Please join us with your family. Your blessings are the most precious gift.',
    whatsapp: 'RSVP on WhatsApp',
    share: 'Share invitation',
    closing: 'With love and regards, for a beautiful new beginning',
    footerDate: '25 December 2026 · Kurnool',
    guestFallback: 'Dear family and friends,',
    guestSuffix: 'Garu and Family,',
    guestLine: 'We would be delighted to have you and your family join us for this special celebration.',
    linkTitle: 'Create a guest invitation link',
    linkHelp: 'Enter a guest name to create a personal invitation URL.',
    linkPlaceholder: 'e.g. Ramesh',
    generate: 'Generate link',
    copyLink: 'Copy link',
    copied: 'Invitation link copied',
    linkReady: 'Personal invitation link',
    backTop: 'Back to top',
  },
  te: {
    nav: ['స్వాగతం', 'ఆహ్వానం', 'వేడుక వివరాలు', 'ఆశీస్సులు'],
    shubham: 'శుభమస్తు',
    welcomeLine: 'ఆనందభరిత కుటుంబ వేడుకకు హృదయపూర్వక ఆహ్వానం',
    cordially: 'మాతో కలిసి ఈ శుభసందర్భాన్ని జరుపుకోవాలని కోరుతూ',
    ceremonyOf: 'సీమంత వేడుక',
    together: '',
    hostBy: 'ప్రేమతో, శుభాకాంక్షలతో,',
    open: 'ఆహ్వాన పత్రికను తెరవండి',
    tap: 'బంగారు ముద్రను తాకి ఆహ్వానాన్ని తెరవండి',
    scroll: 'మరిన్ని వివరాల కోసం స్క్రోల్ చేయండి',
    invitationTitle: 'ఒక చిన్న అద్భుతం… జీవితాంతం నిలిచే ప్రేమ',
    invitationBody: 'మన కుటుంబంలో ఒక అందమైన కొత్త అధ్యాయం ఆరంభమవుతోంది. మాతృత్వపు మధుర ప్రయాణాన్ని ప్రారంభిస్తున్న లిఖితకు ప్రేమతో, ఆనందంతో ఆశీస్సులు అందించేందుకు మీరందరూ మా వెంట ఉండాలని మనస్ఫూర్తిగా ఆహ్వానిస్తున్నాము. మీ రాక, ఆప్యాయత, ఆశీస్సులు ఈ రోజును మరింత ప్రత్యేకంగా మార్చుతాయి.',
    traditional: 'మా కుటుంబ ఆహ్వానం',
    cardLead: 'లిఖిత',
    achyuthWife: 'అచ్యుత్‌తో కలిసి',
    seemantham: 'సీమంత వేడుక..',
    date: '25 డిసెంబర్ 2026',
    time: 'సమయం: ఉదయం 10.30 గంటల నుండి',
    venueTel: 'వేదిక: బాంక్వెట్ హాల్, ఏ/సి, 3వ అంతస్తు, హోటల్ ప్రైమ్ ల్యాండ్, రైల్వే స్టేషన్ ప్రాంగణం, కర్నూలు.',
    lunch: 'విందు: మధ్యాహ్నం 1.00 గంటలకు',
    blessedBy: 'ప్రేమతో, శుభాకాంక్షలతో,',
    detailsTitle: 'ఆశీస్సులతో నిండిన వేడుక',
    detailsIntro: 'సంప్రదాయం, కుటుంబం, ఆనందం నిండిన ఈ శుభ సందర్భానికి విచ్చేయండి.',
    dateLabel: 'తేదీ',
    ceremonyLabel: 'వేడుక ప్రారంభం',
    lunchLabel: 'విందు',
    countdownTitle: 'వేడుక ప్రారంభానికి ఇంకా',
    days: 'రోజులు', hours: 'గంటలు', minutes: 'నిమిషాలు', seconds: 'సెకన్లు',
    today: 'శుభసందర్భం వచ్చేసింది!',
    timeline: 'ఆ రోజు కార్యక్రమం',
    timelineOne: 'ఉదయం 10:30', timelineOneText: 'సీమంత వేడుక ప్రారంభం',
    timelineTwo: 'మధ్యాహ్నం 1:00', timelineTwoText: 'విందు మరియు ఆత్మీయ కలయిక',
    venueTitle: 'మనమంతా కలిసే వేదిక',
    venueName: 'హోటల్ ప్రైమ్ ల్యాండ్',
    hall: 'బాంక్వెట్ హాల్ ఏ/సి · 3వ అంతస్తు',
    address: 'రైల్వే స్టేషన్ ప్రాంగణం, కర్నూలు, ఆంధ్రప్రదేశ్.',
    directions: 'మార్గ సూచనలు',
    addCalendar: 'క్యాలెండర్‌లో చేర్చండి',
    celebrationTitle: 'అందమైన కొత్త ఆరంభానికి వేడుక',
    celebrationBody: 'సీమంతం అనేది ప్రేమ, సంప్రదాయం, కుటుంబ ఆశీస్సుల కలయిక. కాబోయే తల్లిని పూలతో, మంగళకరమైన అలంకరణలతో, ఆప్యాయతతో చుట్టుముట్టి ఆనందాన్ని పంచుకునే మధురమైన సందర్భం. ప్రతి అలంకరణలోనూ సంతోషం, ఆరోగ్యం, శుభం కలగాలనే మనస్ఫూర్తి ఆకాంక్ష ఉంటుంది.',
    jasmine: 'మల్లెపూలు', jasmineText: 'పరిమళించే పూలతో పండుగ అందం.',
    bangles: 'గాజులు', banglesText: 'సంతోషం, మంగళం, సంగీతానికి ప్రతీక.',
    kalash: 'కలశం', kalashText: 'సంపద, శుభం, ఆశీస్సులకు సంప్రదాయ చిహ్నం.',
    mangoLeaves: 'మామిడి తోరణం', mangoLeavesText: 'శుభకార్యానికి ఆహ్వానం పలికే సంప్రదాయ అలంకరణ.',
    saree: 'పట్టు చీర', sareeText: 'సంప్రదాయ పట్టు, పండుగ అలంకరణల సౌందర్యం.',
    lotus: 'తామర పూలు', lotusText: 'అందమైన ఆరంభానికి పుష్పాల శుభాకాంక్ష.',
    swing: 'పండుగ అలంకరణ', swingText: 'ఆప్యాయతతో అలంకరించిన కుటుంబ వేడుక.',
    blessingsTitle: 'ప్రేమతో… ఆశీస్సులతో…',
    blessingsBody: 'మీరు కుటుంబ సమేతంగా విచ్చేసి మీ ఆశీస్సులు అందిస్తే ఈ శుభసందర్భం మరింత మధురంగా మారుతుంది. ఈ అందమైన వేడుకలో మాతో కలిసి ఆనందాన్ని పంచుకోవాలని మనస్ఫూర్తిగా ఆహ్వానిస్తున్నాము.',
    hosts: 'ఆహ్వానిస్తున్నవారు',
    hostOne: 'కె. విజయ లలిత', hostTwo: 'ఏ.వి.ఎస్. పురుషోత్తం',
    hostsNote: 'ఆప్యాయతతో, ప్రార్థనలతో, హృదయపూర్వక శుభాకాంక్షలతో,',
    rsvpTitle: 'మీ రాక కోసం ఎదురుచూస్తున్నాము!',
    rsvpBody: 'కుటుంబ సమేతంగా విచ్చేయండి. మీ ఆశీస్సులే మాకు అమూల్యమైన కానుక.',
    whatsapp: 'వాట్సాప్ ద్వారా స్పందించండి',
    share: 'ఆహ్వానాన్ని పంచుకోండి',
    closing: 'ప్రేమతో… కొత్త ఆరంభానికి శుభాకాంక్షలతో',
    footerDate: '25 డిసెంబర్ 2026 · కర్నూలు',
    guestFallback: 'ప్రియమైన కుటుంబ సభ్యులకు, స్నేహితులకు,',
    guestSuffix: 'గారికి మరియు కుటుంబ సభ్యులకు,',
    guestLine: 'ఈ ప్రత్యేక వేడుకలో మీరు కుటుంబ సమేతంగా పాల్గొంటే మాకు ఎంతో ఆనందంగా ఉంటుంది.',
    linkTitle: 'అతిథుల కోసం ప్రత్యేక ఆహ్వాన లింక్',
    linkHelp: 'అతిథి పేరు నమోదు చేసి వ్యక్తిగత ఆహ్వాన లింక్‌ను రూపొందించండి.',
    linkPlaceholder: 'ఉదా: రమేష్',
    generate: 'లింక్ రూపొందించండి',
    copyLink: 'లింక్ కాపీ చేయండి',
    copied: 'ఆహ్వాన లింక్ కాపీ అయింది',
    linkReady: 'వ్యక్తిగత ఆహ్వాన లింక్',
    backTop: 'పైకి వెళ్లండి',
  },
};

const sectionIds = ['welcome', 'invitation', 'details', 'blessings'];

function Greeting({ name, lang, t }) {
  if (!name) return <>{t.guestFallback}</>;
  if (name.toLowerCase().includes('family')) return lang === 'te' ? <>{name}</> : <>Dear {name},</>;
  return lang === 'te' ? <>{name} {t.guestSuffix}</> : <>Dear {name} {t.guestSuffix}</>;
}

function Countdown({ lang, t }) {
  const [left, setLeft] = useState(() => EVENT_START.getTime() - Date.now());
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, EVENT_START.getTime() - Date.now()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const values = useMemo(() => {
    const seconds = Math.floor(left / 1000);
    return [
      [Math.floor(seconds / 86400), t.days],
      [Math.floor(seconds / 3600) % 24, t.hours],
      [Math.floor(seconds / 60) % 60, t.minutes],
      [seconds % 60, t.seconds],
    ];
  }, [left, t]);
  return (
    <div className="countdown-wrap">
      <p className="eyebrow">{t.countdownTitle}</p>
      {left <= 0 ? <p className="countdown-today">{t.today}</p> : (
        <div className="countdown" aria-live="off">
          {values.map(([n, label]) => <div className="count-unit" key={label}><strong>{String(n).padStart(2, '0')}</strong><span>{label}</span></div>)}
        </div>
      )}
    </div>
  );
}


function AmbientScene({ variant = 'petals' }) {
  return (
    <div className={`ambient-scene ambient-${variant}`} aria-hidden="true">
      <span className="ambient-orb orb-one" />
      <span className="ambient-orb orb-two" />
      <span className="ambient-leaf leaf-one">❧</span>
      <span className="ambient-leaf leaf-two">❧</span>
      <span className="ambient-petal petal-one" />
      <span className="ambient-petal petal-two" />
      <span className="ambient-petal petal-three" />
      <span className="ambient-spark spark-one">✧</span>
      <span className="ambient-spark spark-two">✦</span>
      <span className="ambient-spark spark-three">✧</span>
    </div>
  );
}

function ChapterRail({ active, goTo, lang }) {
  const labels = lang === 'te' ? ['స్వాగతం', 'ఆహ్వానం', 'వేడుక', 'ఆశీస్సులు'] : ['Welcome', 'Invitation', 'The day', 'Blessings'];
  return (
    <aside className="chapter-rail" aria-label="Invitation chapters">
      {sectionIds.map((id, index) => (
        <button key={id} className={active === id ? 'is-active' : ''} onClick={() => goTo(id)} aria-label={labels[index]} title={labels[index]}>
          <span>{String(index + 1).padStart(2, '0')}</span>
        </button>
      ))}
    </aside>
  );
}

function FloralRule() {
  return <div className="floral-rule" aria-hidden="true"><span />✧<span /></div>;
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="section-title reveal">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      <FloralRule />
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

function App() {
  const params = new URLSearchParams(window.location.search);
  const guest = (params.get('to') || params.get('guest') || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);
  const [lang, setLang] = useState('en');
  const [opening, setOpening] = useState(false);
  // Always begin with the sealed invitation; refresh must never auto-open or autoplay.
  const [opened, setOpened] = useState(false);
  const [active, setActive] = useState('welcome');
  const [guestName, setGuestName] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [toast, setToast] = useState('');

  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  // Plays the instrumental recording supplied for this invitation.
  // The envelope click is a direct user gesture, allowing browsers to start playback.
  const startMusic = async () => {
    try {
      if (!audioRef.current) {
        audioRef.current = new Audio(`${import.meta.env.BASE_URL}audio/manasa-vacha-instrumental.mp3`);
        audioRef.current.loop = true;
        audioRef.current.preload = 'auto';
        audioRef.current.volume = 0.85;
      }
      await audioRef.current.play();
      setMusicOn(true);
    } catch (error) {
      console.warn('Background music could not start:', error);
      setMusicOn(false);
      setToast('Music could not start. Please tap Play Music once more and check that the browser tab is not muted.');
      window.setTimeout(() => setToast(''), 4500);
    }
  };

  const stopMusic = () => {
    if (audioRef.current) audioRef.current.pause();
    setMusicOn(false);
  };

  const toggleMusic = async () => {
    if (musicOn) stopMusic();
    else await startMusic();
  };

  useEffect(() => () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  useEffect(() => {
    const pauseWhenHidden = () => {
      if (document.visibilityState === 'hidden' && audioRef.current) {
        audioRef.current.pause();
        setMusicOn(false);
      }
    };
    document.addEventListener('visibilitychange', pauseWhenHidden);
    window.addEventListener('pagehide', pauseWhenHidden);
    return () => {
      document.removeEventListener('visibilitychange', pauseWhenHidden);
      window.removeEventListener('pagehide', pauseWhenHidden);
    };
  }, []);

  const admin = params.get('admin') === '1';
  const t = copy[lang];
  const dateLabel = lang === 'te' ? 'శుక్రవారం, 25 డిసెంబర్ 2026' : 'Friday, 25 December 2026';

  useEffect(() => {
    document.documentElement.lang = lang === 'te' ? 'te' : 'en';
  }, [lang]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const handlePointer = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 20;
      const y = (event.clientY / window.innerHeight - 0.5) * 20;
      document.documentElement.style.setProperty('--parallax-x', `${x.toFixed(1)}px`);
      document.documentElement.style.setProperty('--parallax-y', `${y.toFixed(1)}px`);
    };
    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointer);
      document.documentElement.style.removeProperty('--parallax-x');
      document.documentElement.style.removeProperty('--parallax-y');
    };
  }, []);

  useEffect(() => {
    if (!opened) return undefined;
    // The document viewport is the real scroll root. The previous fixed
    // .site-main scroller + section-sized snap rules made tall chapters clip.
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((node) => revealObserver.observe(node));

    const chapterObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.dataset.section) setActive(visible.target.dataset.section);
    }, { root: null, rootMargin: '-118px 0px -48% 0px', threshold: [0.05, 0.15, 0.3, 0.5] });
    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) chapterObserver.observe(section);
    });
    return () => {
      revealObserver.disconnect();
      chapterObserver.disconnect();
    };
  }, [opened]);

  useEffect(() => {
    if (!opened) return;
    const page = Number.parseInt(params.get('p') || '0', 10);
    if (Number.isFinite(page) && page > 0) {
      const target = document.getElementById(sectionIds[Math.min(sectionIds.length - 1, page)]);
      window.setTimeout(() => target?.scrollIntoView({ behavior: 'smooth' }), 160);
    }
  // Deep-link landing is read once after opening.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened]);

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2600);
  };

  const openInvitation = () => {
    if (opening || opened) return;
    // Start playback only from this explicit user gesture. Audio errors are
    // handled inside startMusic and must never interrupt the invitation UI.
    void startMusic();
    setOpening(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      setOpened(true);
      setOpening(false);
    }, reduced ? 80 : 900);
  };

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActive(id);
  };

  const switchLanguage = () => {
    const nextLanguage = lang === 'en' ? 'te' : 'en';
    setLang(nextLanguage);
    // When changing languages, take visitors back to the beginning so they
    // can read the complete invitation in the newly selected language.
    if (opened) {
      setActive('welcome');
      window.requestAnimationFrame(() => {
        document.getElementById('welcome')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const eventDescription = lang === 'te' ? 'సీమంత వేడుక ఉదయం 10:30 గంటల నుండి. విందు మధ్యాహ్నం 1:00 గంటలకు. ఆహ్వానిస్తున్నవారు: కె. విజయ లలిత, ఏ.వి.ఎస్. పురుషోత్తం.' : 'Seemantham function at 10:30 AM onwards. Lunch / Vindhu at 1:00 PM. Hosts: K. Vijaya Lalitha and AVS Purushotham Rao.';
  const downloadCalendar = () => {
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Likhitha Seemantham//Invitation//EN', 'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT', 'UID:likhitha-seemantham-20261225@invitation', 'DTSTAMP:20261217T000000Z',
      'DTSTART;VALUE=DATE:20261225', 'DTEND;VALUE=DATE:20261226',
      'SUMMARY:Likhitha’s Seemantham Veduka',
      `DESCRIPTION:${eventDescription.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;')}`,
      'LOCATION:BANQUET HALL A/C, 3rd Floor, HOTEL PRIME LAND, Railway Station Premises, Kurnool, Andhra Pradesh',
      'URL:https://maps.app.goo.gl/mddi6trgPWJYNg2u7', 'END:VEVENT', 'END:VCALENDAR', ''
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'Likhitha-Seemantham-25-Dec-2026.ics';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1200);
  };

  const invitationUrl = window.location.href.split('?')[0];
  const guestLink = () => {
    if (!guestName.trim()) {
      showToast(lang === 'te' ? 'దయచేసి అతిథి పేరును నమోదు చేయండి' : 'Please enter a guest name first.');
      return;
    }
    const url = new URL(invitationUrl);
    url.searchParams.set('to', guestName.trim());
    setGeneratedLink(url.toString());
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
    } catch {
      const field = document.createElement('textarea');
      field.value = text;
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      field.remove();
      showToast(t.copied);
    }
  };

  const shareInvitation = async () => {
    const shareData = {
      title: lang === 'te' ? 'లిఖిత సీమంత వేడుక' : "Likhitha's Seemantham",
      text: lang === 'te' ? '25 డిసెంబర్ 2026న కర్నూలులో జరిగే లిఖిత సీమంత వేడుకకు విచ్చేయండి.' : 'Join us for Likhitha and Achyuth’s Seemantham Veduka on 25 December 2026 in Kurnool.',
      url: invitationUrl,
    };
    try {
      if (navigator.share) await navigator.share(shareData);
      else await copyText(invitationUrl);
    } catch (error) {
      if (error?.name !== 'AbortError') await copyText(invitationUrl);
    }
  };

  const whatsappMessage = lang === 'te'
    ? 'నమస్కారం! 25 డిసెంబర్ 2026న కర్నూలులో జరిగే లిఖిత సీమంత వేడుకకు మా రాకను తెలియజేయాలనుకుంటున్నాము.'
    : 'Namaskaram! We would love to confirm our attendance for Likhitha’s Seemantham Veduka on 25 December 2026 at Hotel Prime Land, Kurnool.';
  const whatsappText = encodeURIComponent(whatsappMessage);
  const greeting = guest ? (guest.toLowerCase().includes('family') ? (lang === 'te' ? guest : `Dear ${guest},`) : (lang === 'te' ? `${guest} ${t.guestSuffix}` : `Dear ${guest} ${t.guestSuffix}`)) : t.guestFallback;

  return (
    <div className={`app ${opened ? 'opened' : ''} ${lang === 'te' ? 'telugu-mode' : ''}`}>
      {!opened && (
        <div className={`envelope-screen ${opening ? 'opening' : ''}`}>
          <div className="envelope-glow" />
          <div className="envelope-petals" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ '--i': i, left: `${(i * 17 + 8) % 100}%`, '--fall-duration': `${11 + (i % 5) * 2}s`, '--fall-delay': `${i * -1.2}s`, '--drift': `${((i % 9) - 4) * 17}px` }} />)}</div>
          <BotanicalCorner className="envelope-flower envelope-flower-left" />
          <BotanicalCorner className="envelope-flower envelope-flower-right" />
          <div className="envelope-content">
            <img className="ganesha-mark" src={`${import.meta.env.BASE_URL}artwork/ganesha-gold.webp`} alt="" aria-hidden="true" />
            <p className="eyebrow envelope-kicker">{t.welcomeLine}</p>
            <div className="envelope" role="group" aria-label="Sealed Seemantham invitation">
              <div className="envelope-letter">
                <div className="mini-mandala">✧</div>
                <p className="envelope-blessing">{t.shubham}</p>
                <p className="envelope-title">{lang === 'te' ? 'సీమంత వేడుక' : 'Seemantham Veduka'}</p>
                <p className="envelope-names">Likhitha <span>&</span> Achyuth</p>
                <div className="gold-line" />
                <p className="envelope-personal">{greeting}</p>
                <p className="envelope-date">25 · 12 · 2026</p>
              </div>
              <div className="envelope-body" />
              <div className="envelope-flap" />
              <button className="wax-seal" onClick={openInvitation} aria-label={t.open}>
                <span>ॐ</span>
              </button>
            </div>
            <button className="open-button" onClick={openInvitation}>{t.open}<span>↗</span></button>
            <p className="envelope-hint">✦ &nbsp; {t.tap} &nbsp; ✦</p>
          </div>
          <div className="envelope-footer">{lang === 'te' ? 'కుటుంబ శుభవేడుక · కర్నూలు' : 'A family celebration · Kurnool'}</div>
        </div>
      )}

      <header className={`site-header ${opened ? 'header-visible' : ''}`}>
        <a className="brand" href="#welcome" onClick={(e) => { e.preventDefault(); goTo('welcome'); }} aria-label="Back to welcome">
          <span className="brand-seal">L</span>
          <span><strong>Likhitha</strong><small>{lang === 'te' ? 'సీమంత వేడుక' : 'Seemantham Veduka'}</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {sectionIds.map((id, i) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={(e) => { e.preventDefault(); goTo(id); }}>{t.nav[i]}</a>)}
        </nav>
        <button className="language-toggle" onClick={switchLanguage} aria-label="Switch language">{lang === 'en' ? <><strong>EN</strong><span>/</span> తెలుగు</> : <>EN <span>/</span> <strong>తెలుగు</strong></>}</button>
        <div className="chapter-progress" aria-hidden="true"><span style={{ width: `${((sectionIds.indexOf(active) + 1) / sectionIds.length) * 100}%` }} /></div>
      </header>

      {opened && <ChapterRail active={active} goTo={goTo} lang={lang} />}
      <main className={`site-main ${opened ? 'main-visible' : ''}`}>
        <section className="panel hero-panel" id="welcome" data-section="welcome">
          <AmbientScene variant="welcome" />
          <div className="paper-grain" />
          <BotanicalCorner className="hero-corner hero-corner-left" />
          <BotanicalCorner className="hero-corner hero-corner-right" />
          <div className="floating-petals" aria-hidden="true">{Array.from({ length: 15 }, (_, i) => <i key={i} style={{ '--i': i, left: `${(i * 23 + 5) % 100}%`, '--fall-duration': `${12 + (i % 4) * 2}s`, '--fall-delay': `${i * -1.4}s`, '--drift': `${((i % 7) - 3) * 18}px` }} />)}</div>
          <div className="hero-grid">
            <div className="hero-copy reveal">
              <span className="ornament-top">✧ &nbsp; {t.shubham} &nbsp; ✧</span>
              <p className="eyebrow">{t.welcomeLine}</p>
              {lang === 'en' && <p className="hero-invite-line">{t.cordially}</p>}
              <p className="eyebrow hero-overline">{t.ceremonyOf}</p>
              <h1>{lang === 'te' ? <em>చి.సౌ. లిఖిత</em> : <em>Likhitha</em>}</h1>
              {lang === 'en' && <p className="hero-together">{t.together}</p>}
              {lang === 'te' ? <h2 className="hero-partner telugu-partner"><span>చి. అచ్యుత్</span><small>దంపతుల</small></h2> : <h2 className="hero-partner">Achyuth</h2>}
              <FloralRule />
              <p className="guest-greeting">{lang === 'te' && !guest ? 'ప్రియమైన కుటుంబ సభ్యులకు, స్నేహితులకు,' : <Greeting name={guest} lang={lang} t={t} />}</p>
              <p className="hero-guest-line">{lang === 'te' ? 'మాతో కలిసి ఈ శుభసందర్భాన్ని జరుపుకోవాలని కోరుతూ' : t.guestLine}</p>
              <p className="hero-hostline">{t.hostBy}<br /><strong>{t.hostOne}</strong><br /><strong>{t.hostTwo}</strong></p>
              <button className="text-link" onClick={() => goTo('invitation')}>{t.scroll} <span>↓</span></button>
            </div>
            <div className="hero-art-wrap reveal">
              <div className="hero-art-frame">
                <div className="frame-arch" />
                <img src={`${import.meta.env.BASE_URL}artwork/couple-storybook.webp`} alt="Storybook illustration of Likhitha and Achyuth together" className="hero-art" />
                <span className="frame-stamp">L & A</span>
              </div>
              <div className="art-caption">{lang === 'te' ? 'అందమైన కొత్త అధ్యాయం' : 'A beautiful new chapter'} <span>✧</span> 25.12.2026</div>
            </div>
          </div>
          <div className="hero-bottom"><span>{lang === 'te' ? '25 డిసెంబర్ 2026' : '25 DECEMBER 2026'}</span><span className="bottom-rule"/><span>{lang === 'te' ? 'కర్నూలు · ఆంధ్రప్రదేశ్' : 'KURNOOL · ANDHRA PRADESH'}</span></div>
        </section>

        <section className="panel invitation-panel" id="invitation" data-section="invitation">
          <AmbientScene variant="invitation" />
          <div className="invitation-wash" aria-hidden="true" />
          <div className="section-shell invitation-refined">
            <div className="invitation-heading reveal">
              <p className="eyebrow">{lang === 'te' ? 'మా కుటుంబ ఆహ్వానం' : 'A FAMILY INVITATION'}</p>
              <h2>{lang === 'te' ? 'ఒక చిన్న అద్భుతం… జీవితాంతం నిలిచే ప్రేమ' : 'A Little Miracle, A Lifetime of Love'}</h2>
              <FloralRule />
              <p>{lang === 'te' ? 'మా కోడలు లిఖిత సీమంత వేడుకకు విచ్చేసి మీ ప్రేమను, ఆశీస్సులను అందించవలసిందిగా మనస్ఫూర్తిగా ఆహ్వానిస్తున్నాము.' : 'With joyful hearts, we invite you to bless Likhitha as she celebrates this beautiful new chapter. Your presence and blessings will make the day even more special.'}</p>
              <div className="invitation-family-note">
                <span>❧</span>
                <strong>{lang === 'te' ? 'లిఖిత · అచ్యుత్ దంపతులు' : 'Likhitha and Achyuth'}</strong>
                <span>❧</span>
              </div>
              <p className="invitation-hostline">{t.hostBy}<br /><strong>{t.hostOne}</strong><br /><strong>{t.hostTwo}</strong></p>
              <button className="text-link invitation-jump" onClick={() => goTo('details')}>{lang === 'te' ? 'వేడుక వివరాలు' : 'View the day’s details'} <span>↓</span></button>
            </div>
            <figure className="invitation-art reveal">
              <img src={`${import.meta.env.BASE_URL}artwork/seemantham-swing.webp`} alt="Illustration of Likhitha and Achyuth together on a flower-decorated swing for Seemantham" />
              <figcaption>{lang === 'te' ? 'మాతృత్వపు మధుర ప్రయాణం' : 'A beautiful new chapter begins'}</figcaption>
            </figure>
          </div>
          <div className="memory-gallery" aria-label={lang === 'te' ? 'కుటుంబ చిత్రాలు' : 'Family storybook illustrations'}>
            <figure className="memory-photo memory-photo-portrait"><div className="memory-photo-image-frame"><img src={`${import.meta.env.BASE_URL}artwork/likhitha-portrait.webp`} alt="Likhitha in traditional festive attire" loading="lazy" /></div><figcaption>{lang === 'te' ? 'లిఖిత మధుర క్షణం' : 'A moment to cherish'}</figcaption></figure>
            <figure className="memory-photo memory-photo-couple"><div className="memory-photo-image-frame"><img src={`${import.meta.env.BASE_URL}artwork/couple-family.webp`} alt="Likhitha and Achyuth together" loading="lazy" /></div><figcaption>{lang === 'te' ? 'కుటుంబ ఆనందం' : 'Together in joy'}</figcaption></figure>
            <figure className="memory-photo memory-photo-blessing"><div className="memory-photo-image-frame"><img src={`${import.meta.env.BASE_URL}artwork/couple-blessing.webp`} alt="Likhitha and Achyuth celebrating their new chapter" loading="lazy" /></div><figcaption>{lang === 'te' ? 'కొత్త ఆరంభం' : 'A beautiful beginning'}</figcaption></figure>
            <figure className="memory-photo memory-photo-keepsakes"><div className="memory-photo-image-frame"><img src={`${import.meta.env.BASE_URL}artwork/baby-keepsakes.webp`} alt="Watercolour keepsakes celebrating the new arrival" loading="lazy" /></div><figcaption>{lang === 'te' ? 'చిట్టి అద్భుతం కోసం' : 'For the little miracle'}</figcaption></figure>
          </div>
          <BotanicalCorner className="invitation-corner" />
          <div className="invitation-petals" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div>
        </section>

        <section className="panel details-panel" id="details" data-section="details">
          <AmbientScene variant="details" />
          <div className="day-stickers" aria-hidden="true"><span><JasmineArt /></span><span><BanglesArt /></span><span><LotusArt /></span><span><MangoLeavesArt /></span></div>
          <div className="section-shell details-shell">
            <SectionTitle eyebrow={lang === 'te' ? 'శుక్రవారం · 25 డిసెంబర్ 2026' : 'FRIDAY · 25 DECEMBER 2026'} title={lang === 'te' ? 'శుభదినం · శుభసమయం · వేదిక' : 'The Day & The Details'} subtitle={lang === 'te' ? 'మీ క్యాలెండర్‌లో ఈ రోజును గుర్తుంచుకోండి' : 'Save the date and join us in Kurnool.'} />
            <div className="day-highlight reveal">
              <div className="day-highlight-date"><span>{lang === 'te' ? 'శుక్రవారం' : 'FRIDAY'}</span><strong>25</strong><span>{lang === 'te' ? 'డిసెంబర్ 2026' : 'DECEMBER 2026'}</span></div>
              <div className="day-highlight-time"><span className="day-label">{lang === 'te' ? 'సీమంత వేడుక' : 'SEEMANTHAM CEREMONY'}</span><strong>10:30 <small>AM</small></strong><span>{lang === 'te' ? 'విందు · మధ్యాహ్నం 1:00' : 'Lunch / Vindhu · 1:00 PM'}</span></div>
              <div className="day-highlight-venue"><span className="day-label">{lang === 'te' ? 'వేదిక' : 'VENUE'}</span><strong>HOTEL PRIME LAND</strong><span>Banquet Hall A/C · 3rd Floor</span><span>Railway Station Premises, Kurnool</span></div>
            </div>
            <div className="venue-card reveal">
              <div className="venue-ornament"><KalashArt /></div>
              <div className="venue-copy">
                <p className="eyebrow">{t.venueTitle}</p>
                <h3>{t.venueName}</h3>
                <p className="venue-hall">{t.hall}</p>
                <p>{t.address}</p>
                <div className="venue-actions">
                  <a className="button button-burgundy" href={MAP_URL} target="_blank" rel="noreferrer">{t.directions} <span>↗</span></a>
                  <button className="button button-outline" onClick={downloadCalendar}>{t.addCalendar} <span>＋</span></button>
                </div>
              </div>
              <div className="venue-seal">K<br /><small>ANDHRA</small></div>
            </div>
          </div>
        </section>


        <section className="panel blessings-panel closing-panel" id="blessings" data-section="blessings">
          <AmbientScene variant="blessings" />
          <div className="rsvp-petals" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ '--i': i, left: `${(i * 29 + 4) % 100}%`, '--fall-duration': `${13 + (i % 4) * 2}s`, '--fall-delay': `${i * -1.1}s`, '--drift': `${((i % 7) - 3) * 18}px` }} />)}</div>
          <div className="closing-ornament closing-ornament-left"><KalashArt /><LotusArt /></div>
          <div className="section-shell closing-shell">
            <div className="rsvp-medallion reveal">✧</div>
            <div className="closing-copy reveal">
              <p className="eyebrow">{lang === 'te' ? 'ప్రేమతో · శుభాకాంక్షలతో' : 'WITH LOVE & REGARDS'}</p>
              <h2>{lang === 'te' ? 'మీకు సాదర స్వాగతం' : 'We look forward to welcoming you'}</h2>
              <FloralRule />
              <p className="closing-affection">{lang === 'te' ? 'ఆప్యాయతతో, ప్రార్థనలతో, హృదయపూర్వక శుభాకాంక్షలతో,' : 'With affection, prayers and heartfelt wishes,'}</p>
              <div className="closing-hosts"><h3>{t.hostOne}</h3><h3>{t.hostTwo}</h3></div>
              <p className="closing-welcome">{lang === 'te' ? 'మీకు సాదర స్వాగతం పలకాలని ఎదురుచూస్తున్నాము.' : 'We look forward to welcoming you.'}</p>
              <p className="rsvp-greeting">{greeting}</p>
              <div className="rsvp-actions">
                <a className="button button-cream" href={`https://wa.me/?text=${whatsappText}`} target="_blank" rel="noreferrer">{t.whatsapp} <span>↗</span></a>
                <button className="button button-gold-outline" onClick={shareInvitation}>{t.share} <span>↗</span></button>
                <a className="button button-gold-outline" href={MAP_URL} target="_blank" rel="noreferrer">{t.directions} <span>↗</span></a>
              </div>
            </div>
            {admin && (
              <div className="guest-link-admin reveal">
                <p className="eyebrow">{lang === 'te' ? 'నిర్వాహకులు · అతిథి లింక్' : 'ADMIN · LOCAL LINK GENERATOR'}</p>
                <h3>{t.linkTitle}</h3><p>{t.linkHelp}</p>
                <div className="generator-row"><input value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder={t.linkPlaceholder} aria-label="Guest name"/><button className="button button-cream" onClick={guestLink}>{t.generate}</button></div>
                {generatedLink && <div className="generated-link"><span>{t.linkReady}</span><code>{generatedLink}</code><button onClick={() => copyText(generatedLink)}>{t.copyLink}</button></div>}
                <p className="admin-note">{lang === 'te' ? 'ఇది బ్రౌజర్‌లో పనిచేసే సులభమైన లింక్ సాధనం మాత్రమే.' : 'This is a client-side convenience tool, not a password-protected admin system.'}</p>
              </div>
            )}
            <div className="closing-line reveal"><span>❦</span><p>{t.closing}</p><span>❦</span></div>
          </div>
          <footer className="site-footer"><span>{t.footerDate}</span><a href="#welcome" onClick={(e) => { e.preventDefault(); goTo('welcome'); }}>{t.backTop} ↑</a><span>{lang === 'te' ? 'ప్రేమతో · లిఖిత & ఆచ్యుత్' : 'With love · Likhitha & Achyuth'}</span></footer>
        </section>
      </main>
      {opened && (
        <button
          className={`music-toggle ${musicOn ? 'is-playing' : ''}`}
          onClick={toggleMusic}
          aria-label={musicOn ? 'Pause background music' : 'Play background music'}
          title={musicOn ? 'Pause music' : 'Play instrumental music'}
        >
          <span className="music-note" aria-hidden="true">{musicOn ? '♫' : '♪'}</span>
          <span className="music-label">{musicOn ? 'Music on' : 'Play music'}</span>
          <span className="music-equalizer" aria-hidden="true"><i/><i/><i/><i/></span>
        </button>
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
      {admin && opened && <button className="calendar-floating" onClick={downloadCalendar} title={t.addCalendar}>＋</button>}
    </div>
  );
}

export default App;
