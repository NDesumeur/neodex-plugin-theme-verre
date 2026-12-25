// lancé par le test « local » de NeoDex : le thème se choisit, son dessin (verre.css, sorti de NeoDex en 3.6.1) arrive dans la page
// et dans la barre des tâches sans rien qui vienne d'Internet, puis repart quand on change de thème ; capture de l'accueil
module.exports = async ({ js, sleep, shot = async () => {} }) => {
  const k = 'plugin:neodex.themeverre:verre';
  if (!await js(`!!THEMES['${k}']`)) throw new Error('le thème n’est pas dans la liste');
  await js(`(applyTheme('${k}'), 0)`); await sleep(1500);
  const r = await js(`(() => { const css = document.getElementById('plugThemeCss')?.textContent || '', cs = getComputedStyle(document.documentElement);
    return { style: document.documentElement.dataset.style, len: css.length, net: /url\\((?!["']?data:)/.test(css), mat: cs.getPropertyValue('--mat').trim().slice(0, 22), frise: cs.getPropertyValue('--frise').trim().slice(0, 22), rb: cs.getPropertyValue('--rb').trim(),
      bar: typeof plugThemeBarCss === 'string' && plugThemeBarCss.includes('[data-style=verre]'), kept: (localStorage.nbThemeCss || '').length === css.length }; })()`);
  if (r.style !== 'verre' || !r.len || r.net || !/^url\("?data:image/.test(r.mat) || !/^url\("?data:image/.test(r.frise) || r.rb !== '12px' || !r.bar || !r.kept) throw new Error('dessin : ' + JSON.stringify(r));
  await shot('accueil');
  await js(`(applyTheme('nebula'), 0)`); await sleep(600);
  if (!await js(`!document.getElementById('plugThemeCss') && !localStorage.nbThemeCss`)) throw new Error('le dessin reste après un changement de thème');
  await js(`(applyTheme('${k}'), 0)`); await sleep(800);
  return `style ${r.style} · dessin de ${r.len} caractères, rien d'Internet · motif, frise et arrondi ${r.rb} du plugin · barre des tâches · gardé pour le prochain lancement · retiré au changement de thème`;
};
