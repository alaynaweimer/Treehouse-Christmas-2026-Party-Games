// Shared helpers: decor (lights + snow), escaping, and talking to the Google Sheet.
(function () {
  const H = window.Party = {};
  H.$ = id => document.getElementById(id);
  H.esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  H.fmt = s => s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`;
  H.configured = () => typeof window.SCRIPT_URL === "string" && window.SCRIPT_URL.startsWith("https://");
  H.key = n => String(n).trim().toLowerCase().replace(/\s+/g, " ");

  // Send one row to the sheet. text/plain + no-cors avoids a preflight Apps Script can't answer.
  H.send = async row => {
    if (!H.configured()) throw new Error("not configured");
    await fetch(window.SCRIPT_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(row) });
  };
  H.load = async () => {
    const r = await fetch(window.SCRIPT_URL + "?t=" + Date.now());
    return r.json();
  };

  // Decor
  H.decor = () => {
    const header = document.querySelector("header");
    if (!header) return;
    const colors = ["#e0344a", "#e9b632", "#3aa0ff", "#ffffff", "#2fbf71"];
    let s = '<path d="M0 8 Q125 34 250 8 T500 8 T750 8 T1000 8" fill="none" stroke="#082a1c" stroke-width="3"/>';
    for (let i = 0; i < 24; i++) {
      const x = 20 + i * 41, t = (x % 250) / 250, y = 8 + 26 * 4 * t * (1 - t) * 0.75;
      s += `<rect x="${x - 2}" y="${y}" width="5" height="6" fill="#082a1c"/><ellipse class="bulb" cx="${x + .5}" cy="${y + 15}" rx="6" ry="10" fill="${colors[i % colors.length]}"/>`;
    }
    let flakes = "";
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (let i = 0; i < 28; i++) {
        flakes += `<span class="flake" style="left:${Math.random() * 100}%;font-size:${8 + Math.random() * 14}px;animation-duration:${6 + Math.random() * 8}s;animation-delay:${-Math.random() * 10}s">❄</span>`;
      }
    }
    header.insertAdjacentHTML("afterbegin",
      `<svg class="lights" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">${s}</svg>
       <div aria-hidden="true">${flakes}</div>
       <svg class="hills" viewBox="0 0 1000 44" preserveAspectRatio="none" aria-hidden="true">
         <path d="M0 30 Q150 4 320 26 T640 22 T1000 18 V44 H0Z" fill="#ffffff"/>
         <path d="M0 38 Q200 22 420 36 T820 30 T1000 34 V44 H0Z" fill="#e8f1ec"/></svg>`);
  };
  document.addEventListener("DOMContentLoaded", H.decor);
})();
