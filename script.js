(() => {
  const dict = {
    en: {
      title: 'Has Jesus returned yet?',
      subtitle: 'Tap the card to find out.',
      flip_hint: 'Flip me',
      answer: 'No, he has not',
      footer: 'Last checked: just now.',
      jokes: [
        'Scanning Heaven...',
        'Asking the Pope...',
        'Checking the clouds...',
        'Pinging St. Peter...',
        'Searching the Vatican CCTV...',
        'Refreshing the Book of Revelation...',
        'Waking up the angels...',
        'Counting the horsemen (still 0/4)...',
        'Calibrating the trumpets...',
        'Cross-referencing prophecies...',
        'Knocking on the pearly gates...',
        'Polling local churches...',
        'Reading the comments under Genesis 1:1...',
        'Looking under the couch...',
        'Asking Gabriel for an ETA...',
        'Buffering at 33% (Trinity)...',
        'Checking the sky for anything unusual...',
        'Reviewing recent miracles...',
        'Holding for divine response...',
        'Consulting the burning bush...',
      ],
    },
    de: {
      title: 'Ist Jesus schon zurück?',
      subtitle: 'Klick auf die Karte um es herauszufinden.',
      flip_hint: 'Karte umdrehen',
      answer: 'Nein, ist er nicht',
      footer: 'Zuletzt geprüft: gerade eben.',
      jokes: [
        'Durchsuche den Himmel...',
        'Frage den Papst...',
        'Untersuche die Wolken...',
        'Sende Ping an Petrus...',
        'Werte Vatikan-Überwachungskameras aus...',
        'Lade Offenbarung neu...',
        'Wecke die Engel...',
        'Zähle die Reiter (noch 0/4)...',
        'Stimme die Posaunen...',
        'Gleiche Prophezeiungen ab...',
        'Klopfe an die Himmelspforte...',
        'Befrage lokale Gemeinden...',
        'Lese Kommentare unter Genesis 1,1...',
        'Schaue unter der Couch nach...',
        'Frage Gabriel nach einer Ankunftszeit...',
        'Puffere bei 33 % (Dreifaltigkeit)...',
        'Beobachte den Himmel auf Auffälliges...',
        'Überprüfe jüngste Wunder...',
        'Warte auf göttliche Rückmeldung...',
        'Konsultiere den brennenden Dornbusch...',
      ],
    },
  };

  let lang = localStorage.getItem('jesus-lang') || (navigator.language?.startsWith('de') ? 'de' : 'en');

  const apply = () => {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[lang][k]) el.textContent = dict[lang][k];
    });
    document.getElementById('lang-label').textContent = lang === 'en' ? 'DE' : 'EN';
    document.title = dict[lang].title;
  };
  apply();

  document.getElementById('lang-toggle').addEventListener('click', () => {
    if (locked) return;
    lang = lang === 'en' ? 'de' : 'en';
    localStorage.setItem('jesus-lang', lang);
    apply();
  });

  const card = document.getElementById('card');
  const initial = document.getElementById('initial');
  const loading = document.getElementById('loading');
  const textEl = document.getElementById('loading-text');
  const barFill = document.getElementById('bar-fill');

  let locked = false;

  function pickThree() {
    const pool = [...dict[lang].jokes];
    const out = [];
    for (let i = 0; i < 3; i++) {
      const idx = Math.floor(Math.random() * pool.length);
      out.push(pool.splice(idx, 1)[0]);
    }
    return out;
  }

  function startFlip() {
    if (locked) return;
    locked = true;
    card.classList.add('loading-state');
    initial.style.opacity = '0';

    setTimeout(() => {
      initial.style.display = 'none';
      loading.hidden = false;

      const jokes = pickThree();
      const totalDuration = 9200;
      const perJoke = totalDuration / jokes.length;
      let i = 0;

      const showJoke = (j) => {
        textEl.classList.add('fade');
        setTimeout(() => {
          textEl.textContent = j;
          textEl.classList.remove('fade');
        }, 300);
      };

      textEl.textContent = jokes[0];
      i = 1;

      const interval = setInterval(() => {
        if (i >= jokes.length) {
          clearInterval(interval);
          return;
        }
        showJoke(jokes[i]);
        i++;
      }, perJoke);

      requestAnimationFrame(() => { barFill.style.width = '100%'; barFill.style.transition = `width ${totalDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`; });

      setTimeout(() => {
        card.classList.add('flipped');
      }, totalDuration);
    }, 400);
  }

  card.addEventListener('click', startFlip);
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startFlip(); }
  });
})();
