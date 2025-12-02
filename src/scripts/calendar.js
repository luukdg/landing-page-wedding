export function addToCalendar() {
  const calendarLinks = document.querySelectorAll("#apple, #google, #outlook");

  calendarLinks.forEach((element) => {
    element.addEventListener("click", () => {
      if (element.id === "google") {
        window.open(
          "https://calendar.google.com/calendar/render?action=TEMPLATE&dates=20261231%2F20270101&details=&location=&text=Placeholder%20Wedding",
        );
      }
      if (element.id === "outlook") {
        window.open(
          "https://outlook.live.com/calendar/0/action/compose?allday=true&body=&enddt=2027-01-01T13%3A45%3A00&location=&path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&startdt=2026-12-31T13%3A45%3A00&subject=Placeholder%20Wedding",
        );
      }
    });
  });
}
