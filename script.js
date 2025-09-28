const form = document.getElementById("regForm");
const live = document.getElementById("live");
const cards = document.getElementById("cards");
const tableBody = document.querySelector("#summary tbody");

// Validation helpers
function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function getYear() {
  const year = form.querySelector("input[name='year']:checked");
  return year ? year.value : "";
}

// Clear errors
function clearErrors() {
  document.querySelectorAll(".error").forEach(e => e.textContent = "");
}

// Form submit
form.addEventListener("submit", e => {
  e.preventDefault();
  clearErrors();
  let valid = true;

  const data = {
    first: form.first.value.trim(),
    last: form.last.value.trim(),
    email: form.email.value.trim(),
    prog: form.prog.value,
    year: getYear(),
    interests: form.interests.value.trim(),
    photo: form.photo.value.trim()
  };

  if (!data.first) { document.getElementById("err-first").textContent = "First name required."; valid = false; }
  if (!data.last) { document.getElementById("err-last").textContent = "Last name required."; valid = false; }
  if (!validateEmail(data.email)) { document.getElementById("err-email").textContent = "Valid email required."; valid = false; }
  if (!data.prog) { document.getElementById("err-prog").textContent = "Programme required."; valid = false; }
  if (!data.year) { document.getElementById("err-year").textContent = "Select year."; valid = false; }

  if (!valid) {
    live.textContent = "Fix errors before submitting.";
    return;
  }

  live.textContent = "";
  addEntry(data);
  form.reset();
});

// Add entry → card + table row
function addEntry(data) {
  // Card
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${data.photo || "https://placehold.co/100"}" alt="">
    <h3>${data.first} ${data.last}</h3>
    <p><span class="badge">${data.prog}</span> <span class="badge">Year ${data.year}</span></p>
    <p>${data.interests || ""}</p>
    <button class="remove">Remove</button>
  `;

  // Table row
  const tr = document.createElement("tr");
  tr.innerHTML = `<td>${data.first} ${data.last}</td><td>${data.prog}</td><td>${data.year}</td>`;

  // Remove action
  card.querySelector(".remove").addEventListener("click", () => {
    card.remove();
    tr.remove();
  });

  cards.prepend(card);
  tableBody.prepend(tr);
}
