new Chart(document.querySelector("#graph-inscriptions"), {
  type: "line",
  data: {
    labels: ["Sept.", "Oct.", "Nov.", "Déc."],
    datasets: [{ label: "Inscriptions", data: [32, 45, 28, 19] }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});

new Chart(document.querySelector("#graph-filieres"), {
  type: "doughnut",
  data: {
    labels: ["DMN", "Web", "Design"],
    datasets: [{ label: "Étudiants", data: [52, 44, 28] }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});     