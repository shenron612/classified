const navItems = document.querySelectorAll(".nav span");
const screens = document.querySelectorAll(".screen");

let currentIndex = 0;

// User role: "employer" or "employee"
let userRole = "employer"; // change to "employee" to test

navItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    if (index === currentIndex) return;

    screens.forEach((screen, i) => {
      screen.classList.remove("active", "left");

      if (i < index) {
        screen.classList.add("left");
      }
    });

    screens[index].classList.add("active");

    navItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    currentIndex = index;
  });
});
// Profile internal navigation
const profileItems = document.querySelectorAll(".profile-item");
const profileViews = document.querySelectorAll(".profile-view");
const backButtons = document.querySelectorAll(".sub-header");

profileItems.forEach(item => {
  item.addEventListener("click", () => {
    const target = item.dataset.target;

    profileViews.forEach(view => view.classList.remove("active"));
    document.getElementById(target).classList.add("active");
  });
});

backButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    profileViews.forEach(view => view.classList.remove("active"));
    document.getElementById("profile-home").classList.add("active");
  });
});
// Role-based profile UI
const employerSections = document.querySelectorAll(".employer-only");
const employeeSections = document.querySelectorAll(".employee-only");

function applyUserRole() {
  if (userRole === "employer") {
    employerSections.forEach(el => el.style.display = "block");
    employeeSections.forEach(el => el.style.display = "none");
  } else {
    employerSections.forEach(el => el.style.display = "none");
    employeeSections.forEach(el => el.style.display = "block");
  }
}

applyUserRole();
document.getElementById("role-label").textContent =
  userRole === "employer" ? "Employer account" : "Employee account";
