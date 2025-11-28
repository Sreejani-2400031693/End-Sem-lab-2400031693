// Generate 100 sample students
const students = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: `Student ${i + 1}`
}));

let currentPage = 1;
const perPage = 10;
const totalCount = students.length;
const totalPages = Math.ceil(totalCount / perPage);

// DOM elements
const listEl = document.getElementById("list");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");
const showRange = document.getElementById("showRange");
const totalCountEl = document.getElementById("totalCount");

totalCountEl.textContent = totalCount;

// Render students for the current page
function renderPage() {
  const start = (currentPage - 1) * perPage;
  const end = Math.min(start + perPage, totalCount);

  const pageStudents = students.slice(start, end);

  listEl.innerHTML = pageStudents
    .map(
      (s) => `
      <div class="student">
        <div><strong>${s.name}</strong><div>ID: ${s.id}</div></div>
      </div>
    `
    )
    .join("");

  pageInfo.textContent = `Page ${currentPage} / ${totalPages}`;
  showRange.textContent = `${start + 1} - ${end}`;

  prevBtn.disabled = currentPage <= 1;
  nextBtn.disabled = currentPage >= totalPages;
}

// Buttons
prevBtn.onclick = () => {
  if (currentPage > 1) {
    currentPage--;
    renderPage();
  }
};

nextBtn.onclick = () => {
  if (currentPage < totalPages) {
    currentPage++;
    renderPage();
  }
};

// Initial load
renderPage();
