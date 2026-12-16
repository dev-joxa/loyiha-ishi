// Yorug‘ va qorong‘i mavzu (tanlov sahifalar orasida saqlanadi)
const root = document.documentElement;
try { const t = localStorage.getItem("mavzu"); if (t) root.dataset.theme = t; } catch {}

document.getElementById("theme").addEventListener("click", () => {
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("mavzu", root.dataset.theme); } catch {}
});
