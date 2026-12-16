// Loyihalarning "Batafsil" oynasi va saralash
const loyihalar = [
  {
    "nom": "Onlayn do‘kon",
    "muammo": "Xaridor kerakli mahsulotni tez topa olmaydi.",
    "yechim": "Filtrlar, tezkor qidiruv va sodda buyurtma oqimi.",
    "imkoniyatlar": [
      "Saralash va filtr",
      "Savat va sevimlilar",
      "Telefonga moslik"
    ],
    "texnologiyalar": [
      "React",
      "Redux",
      "REST API"
    ]
  },
  {
    "nom": "Boshqaruv paneli",
    "muammo": "Ma’lumotlar turli joylarda tarqoq.",
    "yechim": "Hammasini bitta panelga jamlash.",
    "imkoniyatlar": [
      "Grafiklar",
      "Qidiriladigan jadval",
      "Rollar"
    ],
    "texnologiyalar": [
      "TypeScript",
      "React"
    ]
  },
  {
    "nom": "Korporativ sayt",
    "muammo": "Eski sayt telefonda noqulay.",
    "yechim": "Moslashuvchan qayta verstka.",
    "imkoniyatlar": [
      "Bir necha til",
      "SEO sozlamalari",
      "Aloqa shakli"
    ],
    "texnologiyalar": [
      "Next.js",
      "Tailwind CSS"
    ]
  },
  {
    "nom": "Landing sahifa",
    "muammo": "Sahifa sekin ochiladi.",
    "yechim": "Rasm, shrift va kodni yengillashtirish.",
    "imkoniyatlar": [
      "Animatsiyalar",
      "Tez yuklanish",
      "Buyurtma tugmasi"
    ],
    "texnologiyalar": [
      "HTML",
      "Sass",
      "JavaScript"
    ]
  },
  {
    "nom": "Ta’lim kabineti",
    "muammo": "O‘quvchi o‘z o‘sishini ko‘rmaydi.",
    "yechim": "Dars, test va progress bir joyda.",
    "imkoniyatlar": [
      "Testlar",
      "Progress chizig‘i",
      "Qorong‘i mavzu"
    ],
    "texnologiyalar": [
      "Vue",
      "Vite"
    ]
  },
  {
    "nom": "Ob-havo ilovasi",
    "muammo": "API bilan ishlashni mashq qilish.",
    "yechim": "Qidiruv, yuklanish va xato holatlari.",
    "imkoniyatlar": [
      "Shahar qidiruvi",
      "Haftalik ko‘rinish",
      "Saqlangan shaharlar"
    ],
    "texnologiyalar": [
      "JavaScript",
      "CSS Grid"
    ]
  }
];

const dlg = document.getElementById("dlg");

document.querySelectorAll("[data-p]").forEach(btn => {
  btn.addEventListener("click", () => {
    const x = loyihalar[btn.dataset.p];
    document.getElementById("dbody").innerHTML = `
      <h2>${x.nom}</h2>
      <p><b>Muammo:</b> ${x.muammo}</p>
      <p><b>Yechim:</b> ${x.yechim}</p>
      <p><b>Imkoniyatlar:</b></p>
      <ul>${x.imkoniyatlar.map(t => `<li>${t}</li>`).join("")}</ul>
      <div class="chips">${x.texnologiyalar.map(t => `<span>${t}</span>`).join("")}</div>`;
    dlg.showModal();
  });
});

const filters = document.querySelectorAll("[data-c]");
filters.forEach(f => {
  f.addEventListener("click", () => {
    filters.forEach(b => {
      b.classList.toggle("o", b !== f);
      b.setAttribute("aria-pressed", b === f);
    });
    document.querySelectorAll(".pr").forEach(card => {
      const turi = card.querySelector(".when").textContent.split("· ")[1];
      card.hidden = f.dataset.c !== "Barchasi" && turi !== f.dataset.c;
    });
  });
});
