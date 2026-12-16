document.addEventListener("DOMContentLoaded", function () {
  // 1. Auto-update footer year
  const footerYear = document.getElementById("footerYear");
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // 2. Close mobile menu automatically when a nav link is tapped
  const navbarCollapse = document.getElementById("navbarContent");
  const navLinks = document.querySelectorAll("#navbarContent .nav-link");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // 3. Pre-select room type when "Book" button on a room card is clicked
  const roomButtons = document.querySelectorAll(".book-room-btn");
  const roomSelect = document.getElementById("roomType");
  roomButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const selectedRoom = btn.getAttribute("data-room");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
    });
  });

  // 4. Bootstrap Form Validation & Success Alert
  const bookingForm = document.getElementById("bookingForm");
  const formAlert = document.getElementById("formAlert");

  if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        formAlert.classList.remove("d-none");
        bookingForm.reset();
        bookingForm.classList.remove("was-validated");
      } else {
        formAlert.classList.add("d-none");
        bookingForm.classList.add("was-validated");
      }
    });
  }
});