// Python çalışmaları sayfanın içinde çalışır (Skulpt). Arduino kodu kopyalanır.
(() => {
  const $ = (i) => document.getElementById(i), kopya = $('kopya');
  if (kopya) { kopya.onclick = async () => { try { await navigator.clipboard.writeText($('kod').textContent); kopya.textContent = 'Kopyalandı'; } catch { getSelection().selectAllChildren($('kod')); kopya.textContent = 'Seçildi, Ctrl+C ile kopyala'; } setTimeout(() => (kopya.textContent = 'Kodu kopyala'), 2500); }; return; }
  const kod = $('kod'), yaz = $('yaz'), ilk = kod.value, boy = () => { kod.style.height = 'auto'; kod.style.height = kod.scrollHeight + 4 + 'px'; }; boy(); kod.addEventListener('input', boy); let is = 0, iptal = null;
  kod.addEventListener('keydown', (e) => { if (e.key === 'Tab' && !e.shiftKey && !kod.dataset.cik) { e.preventDefault(); document.execCommand('insertText', false, '    '); } if (e.key === 'Escape') kod.dataset.cik = '1'; }); kod.addEventListener('focus', () => delete kod.dataset.cik);
  const ekle = (t, s) => { const e = document.createElement('span'); if (s) e.className = s; e.textContent = t; yaz.append(e); };
  const HATA = [[/bad input|invalid syntax|unexpected EOF|EOF in multi/, 'Yazım hatası var. Parantez, tırnak ve satır sonundaki iki noktaya bak.'], [/indent/i, 'Girinti hatası. Satır başındaki boşlukları kontrol et.'], [/name '(.+?)' is not defined/, 'Bu ad tanınmıyor. Yazımını kontrol et, büyük küçük harf fark eder.'], [/invalid literal for int/, 'Sayı yerine başka bir şey yazdın. Yalnız rakam gir.'], [/out of range/, 'Listede olmayan bir sıraya bakıyorsun.'], [/ZeroDivision|division by zero/, 'Sıfıra bölünmez.']];
  const sor = (soru) => new Promise((ok, red) => { const f = $('gir'); $('soru').textContent = soru || 'Yanıtın:'; f.hidden = false; $('girdi').value = ''; $('girdi').focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest' }); iptal = red; f.onsubmit = (e) => { e.preventDefault(); const d = $('girdi').value; f.hidden = true; iptal = null; ekle((soru || '') + d + '\n'); ok(d); }; });
  const bitti = () => { $('gir').hidden = true; $('dur').hidden = true; $('calistir').disabled = false; iptal = null; };
  $('calistir').onclick = async () => {
    const no = ++is; yaz.textContent = ''; const c = $('cizim'), t = /import turtle|from turtle/.test(kod.value); c.hidden = !t; c.replaceChildren(); $('calistir').disabled = true; $('dur').hidden = false;
    Sk.configure({ output: (x) => { if (no === is) ekle(x); }, read: (f) => { if (!Sk.builtinFiles?.files[f]) throw 'Dosya yok: ' + f; return Sk.builtinFiles.files[f]; }, __future__: Sk.python3, inputfun: sor, inputfunTakesPrompt: true, execLimit: null, yieldLimit: 100, killableWhile: true, killableFor: true });
    const w = Math.min(520, $('cizim').parentNode.clientWidth - 42); (Sk.TurtleGraphics ||= {}).target = 'cizim'; Sk.TurtleGraphics.width = w; Sk.TurtleGraphics.height = Math.min(w, 460);
    try { await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, kod.value, true), { '*': () => { if (no !== is) throw new Error('durdu'); } }); if (no === is && !yaz.textContent && !t) ekle('Program bitti, ekrana bir şey yazmadı.'); }
    catch (e) { if (no === is) { const m = String(e), a = HATA.find(([r]) => r.test(m)), l = m.match(/line (\d+)/)?.[1]; ekle('\n' + (l ? l + '. satır: ' : '') + (a ? a[1] : 'Program durdu.') + '\n' + m, 'hata'); } }
    if (no === is) bitti();
  };
  $('dur').onclick = () => { is++; iptal?.(new Error('durdu')); bitti(); ekle('\nDurduruldu.'); }; $('basa').onclick = () => { kod.value = ilk; boy(); };
})();
