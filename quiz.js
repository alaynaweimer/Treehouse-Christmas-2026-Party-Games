// Quiz engine used by emoji.html and trivia.html.
// Each page sets window.GAME = { id, items: [{ e: "emoji" or q: "question", a: "answer", o: [wrong answers] }] }
(function () {
  const P = window.Party, $ = P.$, esc = P.esc, G = window.GAME;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const qs = G.items.map(q => ({ ...q, choices: shuffle([q.a, ...q.o]) }));
  let picks = [], started = 0;

  const clue = (q, big) => q.e
    ? `<div class="emo"${big ? "" : ' style="font-size:36px"'}>${q.e}</div>`
    : `<div class="text">${esc(q.q)}</div>`;

  document.addEventListener("DOMContentLoaded", () => {
    $("count").textContent = qs.length;
    try { const n = localStorage.getItem("party-name"); if (n) $("name").value = n; } catch (e) {}

    $("go").addEventListener("click", () => {
      const n = $("name").value.trim();
      if (n.length < 2) { $("startErr").textContent = "Please enter your name first."; return; }
      try { localStorage.setItem("party-name", n); } catch (e) {}
      $("start").classList.add("hide");
      $("game").classList.remove("hide");
      $("qs").innerHTML = qs.map((q, i) =>
        `<div class="card q"><div class="num">${i + 1} of ${qs.length}</div>${clue(q, true)}
         <div class="opts" role="group" aria-label="Question ${i + 1}">${q.choices.map((c, j) =>
           `<button data-q="${i}" data-c="${j}" aria-pressed="false">${esc(c)}</button>`).join("")}</div></div>`).join("");
      picks = new Array(qs.length).fill(null);
      $("progress").textContent = `0 of ${qs.length} answered`;
      started = Date.now();
      window.scrollTo(0, 0);
    });
    $("name").addEventListener("keydown", e => { if (e.key === "Enter") $("go").click(); });

    $("qs").addEventListener("click", e => {
      const b = e.target.closest("button[data-q]"); if (!b) return;
      picks[+b.dataset.q] = +b.dataset.c;
      b.parentElement.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      const n = picks.filter(p => p !== null).length;
      $("progress").textContent = `${n} of ${qs.length} answered`;
      $("submit").disabled = n < qs.length;
    });

    $("submit").addEventListener("click", async () => {
      const seconds = Math.round((Date.now() - started) / 1000);
      const score = qs.reduce((s, q, i) => s + (q.choices[picks[i]] === q.a ? 1 : 0), 0);
      const name = $("name").value.trim();
      $("submit").disabled = true; $("submit").textContent = "Sending…";
      let saved = false;
      try { await P.send({ game: G.id, name, points: score, total: qs.length, seconds }); saved = true; } catch (e) {}
      $("game").classList.add("hide");
      $("done").classList.remove("hide");
      $("who").textContent = name;
      $("score").textContent = `${score}/${qs.length}`;
      $("timeTxt").textContent = `Finished in ${P.fmt(seconds)}`;
      $("saved").textContent = saved ? "✓ Your score is on the scoreboard." : "⚠ Your score didn't send. Please tell the host your score.";
      $("review").innerHTML = qs.map((q, i) =>
        `<div class="card q">${clue(q, false)}<div class="opts">${q.choices.map((c, j) => {
          const cls = c === q.a ? "right" : (j === picks[i] ? "wrong" : "");
          return `<button disabled class="${cls}">${esc(c)}</button>`; }).join("")}</div></div>`).join("");
      window.scrollTo(0, 0);
    });
  });
})();
