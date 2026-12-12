const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab-panel');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(item => { item.classList.remove('active'); item.setAttribute('aria-selected','false'); });
  panels.forEach(panel => { panel.classList.remove('active'); panel.hidden = true; });
  tab.classList.add('active');
  tab.setAttribute('aria-selected','true');
  const panel = document.getElementById(tab.dataset.tab);
  if (panel) { panel.hidden = false; panel.classList.add('active'); }
}));
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', links.classList.contains('open') ? 'true' : 'false');
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => links.classList.remove('open')));
