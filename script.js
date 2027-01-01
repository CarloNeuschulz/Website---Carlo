const today = new Date();

//Semester
const semesterStart = new Date(2025, 9, 1); // Beginn erstes Semester

const vergangeneMonate = ((today.getFullYear() - semesterStart.getFullYear()) * 12 + (today.getMonth() - semesterStart.getMonth()));

const semester = Math.floor(vergangeneMonate/6) + 1;

document.getElementById("semester").textContent = semester; 