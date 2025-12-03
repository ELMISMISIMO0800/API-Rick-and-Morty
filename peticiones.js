const myMain = document.getElementById("main");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");

function loadPage(pageNumber) {
  myMain.innerHTML = "";

  fetch(`https://rickandmortyapi.com/api/character/?page=${pageNumber}`)
    .then(res => res.json())
    .then(data => {
      data.results.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;

        const name = document.createElement("h3");
        name.textContent = item.name;

        const info = document.createElement("p");
        info.classList.add("info");
        info.innerHTML = `
          <span class="status">${item.status}</span> <br>
          Especie: ${item.species} <br>
          Origen: ${item.origin.name}
        `;

        // 👉 Al hacer clic en una tarjeta, mostrar modal con datos
        card.addEventListener("click", () => showCharacterData(item));

        card.append(img, name, info);
        myMain.append(card);
      });
    })
    .catch(() => {
      myMain.innerHTML = "<h2>🚨 Error al cargar personajes</h2>";
    });
}

// Cargar la página 1 por defecto
loadPage(1);

// Botones de navegación
btn1.addEventListener("click", () => loadPage(1));
btn2.addEventListener("click", () => loadPage(2));

// === MODAL ===
const modal = document.getElementById("characterModal");
const modalContent = document.getElementById("characterData");
const closeModalBtn = document.querySelector(".close");

function showCharacterData(character) {
  modal.classList.remove("hidden");
  modalContent.textContent = JSON.stringify(character, null, 2);
}

// Cerrar modal al hacer clic en la X
closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

// Cerrar modal al hacer clic fuera del cuadro
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});

