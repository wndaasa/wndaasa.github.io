// 시안 비교용: 강조색과 라이트, 다크를 바꾸는 떠 있는 버튼. 고른 값은 페이지를 옮겨도 유지된다.
// 첫 화면 전의 적용은 각 페이지 <head>의 인라인 스크립트가 하고, 이 파일은 버튼만 그린다.
// 강조색을 확정하면 이 파일과 base.css의 후보 규칙을 지운다
(function () {
  const PALETTES = [
    { id: '', name: '검정', color: '#1d1b19' },
    { id: 'terracotta', name: '테라코타', color: '#9c4a2f' },
    { id: 'vermilion', name: '버밀리언', color: '#c4432b' },
    { id: 'mustard', name: '머스터드', color: '#8f6a14' },
  ]
  const root = document.documentElement
  const save = (key, value) => { try { localStorage.setItem(key, value) } catch {} }

  const bar = document.createElement('div')
  bar.className = 'palette-switch'
  bar.setAttribute('role', 'group')
  bar.setAttribute('aria-label', '색 시안 비교')
  bar.innerHTML =
    PALETTES.map(p => `<button class="dot" data-palette="${p.id}" title="${p.name}" aria-label="${p.name}"><span style="background:${p.color}"></span></button>`).join('') +
    '<span class="sep"></span>' +
    '<button class="theme" title="라이트, 다크 전환" aria-label="라이트, 다크 전환">' +
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/></svg></button>'
  document.body.appendChild(bar)

  function sync() {
    bar.querySelectorAll('.dot').forEach(b => b.setAttribute('aria-pressed', String((root.dataset.palette || '') === b.dataset.palette)))
  }
  bar.addEventListener('click', e => {
    const b = e.target.closest('button')
    if (!b) return
    if (b.classList.contains('dot')) {
      if (b.dataset.palette) root.dataset.palette = b.dataset.palette
      else delete root.dataset.palette
      save('pf.palette', b.dataset.palette)
    } else {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
      save('pf.theme', root.dataset.theme)
    }
    sync()
  })
  sync()
})()
