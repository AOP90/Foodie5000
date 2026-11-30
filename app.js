const route = [
  { day: "Monday", place: "North Canton", address: "North Canton, OH", hours: "11:30 AM – 2:30 PM", map: "North Canton, OH" },
  { day: "Tuesday", place: "North Canton", address: "North Canton, OH", hours: "11:30 AM – 2:30 PM", map: "North Canton, OH" },
  { day: "Wednesday", place: "North Canton", address: "North Canton, OH", hours: "11:30 AM – 2:30 PM", map: "North Canton, OH" },
  { day: "Thursday", place: "North Canton", address: "North Canton, OH", hours: "5:00 PM – 9:00 PM", map: "North Canton, OH" },
  { day: "Friday", place: "North Canton", address: "North Canton, OH", hours: "5:00 PM – 9:00 PM", map: "North Canton, OH" },
  { day: "Saturday", place: "North Canton", address: "North Canton, OH", hours: "12:00 PM – 8:00 PM", map: "North Canton, OH" },
  { day: "Sunday", place: "North Canton", address: "North Canton, OH", hours: "12:00 PM – 5:00 PM", map: "North Canton, OH" }
];

const routeGrid = document.querySelector("#route-grid");
if (routeGrid) {
  const todayIndex = (new Date().getDay() + 6) % 7;
  route.forEach((stop, index) => {
    const card = document.createElement("article");
    card.className = `route-card${index === todayIndex ? " is-today" : ""}`;
    if (index === todayIndex) card.setAttribute("aria-current", "date");
    card.innerHTML = `<span class="route-day">${stop.day}${index === todayIndex ? '<i> TODAY</i>' : ""}</span><strong>${stop.place}</strong><span>${stop.hours}</span>`;
    routeGrid.append(card);
  });

  const today = route[todayIndex];
  const day = document.querySelector("#today-day");
  const location = document.querySelector("#today-location");
  const address = document.querySelector("#today-address");
  const hours = document.querySelector("#today-hours");
  const map = document.querySelector("#today-map");
  const mapLink = document.querySelector("#map-link");
  if (day) day.textContent = today.day.toUpperCase();
  if (location) location.textContent = today.place;
  if (address) address.textContent = today.address;
  if (hours) hours.textContent = today.hours;
  if (map) map.src = `https://maps.google.com/maps?q=${encodeURIComponent(today.map)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  if (mapLink) mapLink.href = `https://maps.google.com/?q=${encodeURIComponent(today.map)}`;
}

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    siteNav.classList.toggle("is-open", !expanded);
  });
}

const bookingForm = document.querySelector("#booking-form");
if (bookingForm) {
  const eventDate = bookingForm.querySelector("#event-date");
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  eventDate.min = localToday;
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("#form-status");
    status.textContent = "Thanks! Your details are ready, but this demo form isn't connected to an inbox yet.";
  });
}

document.querySelectorAll("[data-demo-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector("[role='status']");
    status.textContent = "Thanks! This demo form isn't connected to an inbox yet, so your submission wasn't sent.";
  });
});
