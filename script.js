document.querySelector(".menu-toggle").addEventListener("click", () => {
  const nav = document.querySelector(".mobile-nav");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
});
// --- MENU ---
document.querySelector(".menu-toggle").addEventListener("click", () => {
  const nav = document.querySelector(".mobile-nav");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
});

// --- KALENDER ---
const monthYear = document.getElementById("monthYear");
const calendarGrid = document.getElementById("calendarGrid");
const prevBtn = document.getElementById("prevMonth");
const nextBtn = document.getElementById("nextMonth");

let currentDate = new Date();

// Pas deze lijst aan met je bezette dagen (format: "YYYY-MM-DD")
const bookedDays = [
  "2025-10-31",
  "2025-11-02",
  "2025-11-07",
  "2025-11-14"
];

function renderCalendar() {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const monthNames = [
    "Januari", "Februari", "Maart", "April", "Mei", "Juni",
    "Juli", "Augustus", "September", "Oktober", "November", "December"
  ];

  monthYear.textContent = `${monthNames[month]} ${year}`;

  calendarGrid.innerHTML = "";

  // lege cellen voor de eerste dagen van de maand
  for (let i = 0; i < firstDay.getDay(); i++) {
    const empty = document.createElement("div");
    calendarGrid.appendChild(empty);
  }

  // dagen van de maand
  for (let day = 1; day <= lastDay.getDate(); day++) {
    const fullDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const div = document.createElement("div");
    div.classList.add("calendar-day");

    if (bookedDays.includes(fullDate)) {
      div.classList.add("booked");
    } else {
      div.classList.add("available");
    }

    div.textContent = day;
    calendarGrid.appendChild(div);
  }
}

prevBtn.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
});

nextBtn.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
});

renderCalendar();
