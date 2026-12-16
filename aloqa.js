// Aloqa shakli: tayyor xabarni nusxalaydi
const $ = id => document.getElementById(id);

$("form").addEventListener("submit", async e => {
  e.preventDefault();
  const text = `Salom! Men ${$("f-name").value}. Mavzu: ${$("f-type").value}.\n${$("f-msg").value}`;
  try {
    await navigator.clipboard.writeText(text);
    $("status").textContent = "Nusxalandi.";
  } catch {
    $("status").textContent = "Nusxalab bo‘lmadi. Matnni qo‘lda nusxalang: " + text;
  }
});
