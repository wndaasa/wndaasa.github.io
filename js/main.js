/* 모든 페이지 공통: 화면을 한 화면 가까이 내리면 오른쪽 아래에 맨 위로 버튼을 보인다 */
(function () {
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "to-top";
  btn.setAttribute("aria-label", "맨 위로");
  btn.title = "맨 위로";
  btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(btn);

  function update() { btn.classList.toggle("show", window.scrollY > window.innerHeight * 0.6); }
  btn.addEventListener("click", function () { window.scrollTo({ top: 0 }); });
  window.addEventListener("scroll", update, { passive: true });
  update();
})();
