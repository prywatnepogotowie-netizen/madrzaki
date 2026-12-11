/* „Pomóż nam się ulepszać” – zakładka z opiniami (zawsze widoczna).
   Zapis do Supabase (tabela public.opinie, tylko INSERT dla gości). Bez ciasteczek.
   Strona ustawia window.FB_SITE = 'rm' | 'bystrzaki' | 'madrzaki' (domyślnie wg domeny). */
(function(){
  if (window.__fbw) return; window.__fbw = 1;
  var URL_ = 'https://djysqborsvrfdjgjbehm.supabase.co/rest/v1/opinie',
      KEY = 'sb_publishable_UpzGJUWwaK7l8_hrQVTT0Q_WAn2DDtt';
  var h = location.hostname;
  var SITE = window.FB_SITE || (/bystrzaki/.test(h) ? 'bystrzaki' : /madrzaki/.test(h) ? 'madrzaki' : 'rm');
  var RM = SITE === 'rm';
  var T = {
    rm:        { col: '#e63946', ask: 'Co chcesz tu zobaczyć? Czego brakuje do nauki?' },
    bystrzaki: { col: '#f77f00', ask: 'Jaką grę albo zmianę chcielibyście zobaczyć? (pisze rodzic)' },
    madrzaki:  { col: '#3a86ff', ask: 'Czego brakuje? Jaki temat, gra albo poprawka?' }
  }[SITE];
  var TOPICS = ['EKG 12-odprowadzeniowe', 'Pediatria – scenariusze', 'Urazy (ITLS / PHTLS)', 'Leki – fiszki i dawki',
                'Egzamin dyplomowy – testy', 'Położnictwo i noworodek', 'Stany nagłe internistyczne', 'Psychiatria i agresja'];

  var css = '.fbw-tab{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:9997;writing-mode:vertical-rl;rotate:180deg;'
   + 'background:' + T.col + ';color:#fff;border:0;border-radius:0 10px 10px 0;padding:14px 9px;font:700 13px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);letter-spacing:.3px}'
   + '.fbw-bg{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px}'
   + '.fbw-box{background:#fff;color:#14213d;border-radius:18px;max-width:440px;width:100%;max-height:92vh;overflow:auto;padding:20px 20px 16px;font:15px/1.45 system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.35)}'
   + '.fbw-box h3{margin:0 0 4px;font-size:20px}.fbw-box p{margin:0 0 12px;color:#555;font-size:14px}'
   + '.fbw-box textarea,.fbw-box input[type=email]{width:100%;box-sizing:border-box;border:1.5px solid #ccd;border-radius:10px;padding:10px;font:inherit}'
   + '.fbw-box textarea{min-height:96px;resize:vertical}.fbw-row{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}'
   + '.fbw-row button{border:1.5px solid #ccd;background:#f5f6fa;border-radius:999px;padding:6px 12px;font:600 13px system-ui;cursor:pointer;color:#14213d}'
   + '.fbw-row button.on{background:' + T.col + ';border-color:' + T.col + ';color:#fff}'
   + '.fbw-topics label{display:flex;gap:8px;align-items:center;font-size:14px;margin:4px 0}'
   + '.fbw-go{margin-top:12px;width:100%;border:0;border-radius:12px;padding:12px;font:800 16px system-ui;color:#fff;background:' + T.col + ';cursor:pointer}'
   + '.fbw-x{float:right;border:0;background:none;font-size:24px;line-height:1;cursor:pointer;color:#888}.fbw-sm{font-size:12px;color:#777;margin-top:8px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var tab = document.createElement('button');
  tab.className = 'fbw-tab'; tab.type = 'button'; tab.textContent = '💬 Pomóż nam się ulepszać';
  tab.setAttribute('aria-label', 'Pomóż nam się ulepszać – wyślij opinię');
  function ready(f){ document.body ? f() : document.addEventListener('DOMContentLoaded', f); }
  // Bystrzaki: bez pływającej zakładki (dzieci), tylko przyciski [data-fbw-open] w strefie rodzica
  ready(function(){
    if (SITE !== 'bystrzaki' || /^\/(blog\/|zabawy)/.test(location.pathname)) document.body.appendChild(tab);
    document.querySelectorAll('[data-fbw-open]').forEach(function(b){ b.addEventListener('click', function(e){ e.preventDefault(); tab.onclick(); }); });
  });

  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  tab.onclick = function(){
    var kinds = RM ? [['pomysl','💡 Pomysł'],['blad','⚠️ Błąd w treści'],['temat','🗳️ Zagłosuj na temat']] : [['pomysl','💡 Pomysł'],['blad','⚠️ Coś nie działa']];
    var kind = 'pomysl';
    var bg = document.createElement('div'); bg.className = 'fbw-bg';
    bg.innerHTML = '<div class="fbw-box" role="dialog" aria-modal="true"><button class="fbw-x" aria-label="Zamknij">×</button>'
      + '<h3>Pomóż nam się ulepszać</h3><p>' + esc(T.ask) + '</p>'
      + '<div class="fbw-row">' + kinds.map(function(k,i){ return '<button type="button" data-k="' + k[0] + '"' + (i ? '' : ' class="on"') + '>' + k[1] + '</button>'; }).join('') + '</div>'
      + (RM ? '<div class="fbw-topics" hidden>' + TOPICS.map(function(t){ return '<label><input type="checkbox" value="' + esc(t) + '"> ' + esc(t) + '</label>'; }).join('') + '</div>' : '')
      + '<textarea maxlength="2000" placeholder="Napisz tutaj…"></textarea>'
      + '<div style="margin-top:8px"><input type="email" maxlength="120" placeholder="E-mail (opcjonalnie – jeśli chcesz odpowiedź)"></div>'
      + '<button class="fbw-go" type="button">Wyślij</button>'
      + '<div class="fbw-sm">Zapisujemy tylko treść, stronę i podany e-mail. Dziękujemy!</div></div>';
    document.body.appendChild(bg);
    var box = bg.firstChild, ta = box.querySelector('textarea'), tp = box.querySelector('.fbw-topics');
    function close(){ bg.remove(); }
    bg.onclick = function(e){ if (e.target === bg) close(); };
    box.querySelector('.fbw-x').onclick = close;
    box.querySelectorAll('.fbw-row button').forEach(function(b){ b.onclick = function(){
      box.querySelectorAll('.fbw-row button').forEach(function(x){ x.classList.remove('on'); });
      b.classList.add('on'); kind = b.dataset.k;
      if (tp) tp.hidden = kind !== 'temat';
      ta.placeholder = kind === 'blad' ? (RM ? 'Co jest błędne i na której stronie? Jeśli możesz, podaj źródło (np. wytyczne ERC).' : 'Co nie działa? Na jakim urządzeniu?')
                     : kind === 'temat' ? 'Inny temat? Dopisz tutaj (opcjonalnie)' : 'Napisz tutaj…';
    }; });
    setTimeout(function(){ ta.focus(); }, 50);
    box.querySelector('.fbw-go').onclick = function(){
      var go = this, votes = tp ? [].slice.call(tp.querySelectorAll('input:checked')).map(function(i){ return i.value; }) : [];
      var msg = ta.value.trim();
      if (!msg && !votes.length) { ta.focus(); ta.style.borderColor = '#e63946'; return; }
      go.disabled = true; go.textContent = 'Wysyłam…';
      fetch(URL_, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ site: SITE, kind: kind, path: location.pathname.slice(0, 160), msg: msg.slice(0, 2000),
          votes: votes, contact: box.querySelector('input[type=email]').value.trim().slice(0, 120),
          dev: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'telefon' : 'komputer' }) })
      .then(function(r){ if (!r.ok) throw 0;
        box.innerHTML = '<button class="fbw-x" aria-label="Zamknij">×</button><h3>Dziękujemy! 🙌</h3><p>Każdą wiadomość czytamy i bierzemy pod uwagę przy kolejnych zmianach.</p><button class="fbw-go" type="button">Zamknij</button>';
        box.querySelector('.fbw-x').onclick = close; box.querySelector('.fbw-go').onclick = close; })
      .catch(function(){ go.disabled = false; go.textContent = 'Nie udało się – spróbuj ponownie'; });
    };
  };
})();
