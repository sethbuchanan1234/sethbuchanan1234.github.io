// Global Constants
const button = document.querySelector("button");
const toggle = document.getElementById('theme-toggle');
const moonIcon = document.getElementById("moon-icon");
const sunIcon = document.getElementById("sun-icon");

const body = document.body;

toggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  // Save preference in localStorage
  const isDark = body.classList.contains('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  console.log(`Theme toggled to: ${isDark ? 'dark' : 'light'}`);
  if (isDark) {
    moonIcon.style.display = 'none';
    sunIcon.style.display = 'inline';
  } else {
    moonIcon.style.display = 'inline';
    sunIcon.style.display = 'none';
  }
});

// document.addEventListener("DOMContentLoaded", () => {
//     fetch("https://raw.githubusercontent.com/sheriefvt/website_info/refs/heads/main/experience.TXT")
//         .then(res => res.text())
//         .then(data => {
//             document.getElementById("experience").innerText = data;
//         })
//         .catch(err => console.error(err));
// });