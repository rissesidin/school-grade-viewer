const classesByTerm = {
  fall: [
    { name: "Biology", teacher: "Ms. Rivera", grade: 94, letter: "A", progress: 88, icon: "✿", color: "green" },
    { name: "English Literature", teacher: "Mr. Chen", grade: 91, letter: "A-", progress: 76, icon: "▤", color: "" },
    { name: "World History", teacher: "Mrs. Patel", grade: 88, letter: "B+", progress: 82, icon: "◷", color: "orange" },
    { name: "Algebra II", teacher: "Mr. Brooks", grade: 86, letter: "B", progress: 69, icon: "∑", color: "blue" },
    { name: "Art & Design", teacher: "Ms. Kim", grade: 85, letter: "B", progress: 91, icon: "✎", color: "pink" },
    { name: "Chemistry", teacher: "Dr. Lewis", grade: 82, letter: "B-", progress: 64, icon: "⚗", color: "yellow" },
  ],
  spring: [
    { name: "Biology", teacher: "Ms. Rivera", grade: 91, letter: "A-", progress: 100, icon: "✿", color: "green" },
    { name: "English Literature", teacher: "Mr. Chen", grade: 87, letter: "B+", progress: 100, icon: "▤", color: "" },
    { name: "World History", teacher: "Mrs. Patel", grade: 85, letter: "B", progress: 100, icon: "◷", color: "orange" },
    { name: "Algebra II", teacher: "Mr. Brooks", grade: 84, letter: "B", progress: 100, icon: "∑", color: "blue" },
    { name: "Art & Design", teacher: "Ms. Kim", grade: 83, letter: "B", progress: 100, icon: "✎", color: "pink" },
    { name: "Chemistry", teacher: "Dr. Lewis", grade: 80, letter: "B-", progress: 100, icon: "⚗", color: "yellow" },
  ],
};
const assignments = [
  { title: "Cell structure lab report", subject: "Biology · Oct 18", score: "94%", icon: "✿" },
  { title: "The Great Gatsby essay", subject: "English · Oct 16", score: "91%", icon: "▤" },
  { title: "Quadratic equations quiz", subject: "Algebra II · Oct 14", score: "Pending", icon: "∑" },
];
const rows = document.querySelector("#grade-rows");
const search = document.querySelector("#search");
const term = document.querySelector("#term");
let activeClasses = classesByTerm.fall;

function renderClasses() {
  const query = search.value.trim().toLowerCase();
  const matching = activeClasses.filter((item) => `${item.name} ${item.teacher}`.toLowerCase().includes(query));
  rows.innerHTML = matching.map((item) => `
    <tr><td><div class="subject"><span class="subject-icon ${item.color}" aria-hidden="true">${item.icon}</span>${item.name}</div></td>
    <td>${item.teacher}</td><td><span class="grade ${item.letter.startsWith("B") ? "b" : ""}">${item.letter}</span></td>
    <td><div class="track" role="img" aria-label="${item.progress}% of grades recorded"><span style="width:${item.progress}%"></span></div></td></tr>`).join("");
  document.querySelector("#empty").hidden = matching.length > 0;
  document.querySelector("#result-count").textContent = `Showing ${matching.length} ${matching.length === 1 ? "class" : "classes"}`;
}
function renderSummary() {
  const average = activeClasses.reduce((sum, item) => sum + item.grade, 0) / activeClasses.length;
  const best = activeClasses.reduce((top, item) => item.grade > top.grade ? item : top, activeClasses[0]);
  document.querySelector("#average").textContent = `${average.toFixed(1)}%`;
  document.querySelector("#class-count").textContent = activeClasses.length;
  document.querySelector("#graded").innerHTML = term.value === "fall" ? '24 <i>/ 28</i>' : '28 <i>/ 28</i>';
  document.querySelector("#best").textContent = best.name;
  document.querySelector("#best-grade").textContent = `${best.letter} · ${best.grade}%`;
}
document.querySelector("#assignment-list").innerHTML = assignments.map((item) => `
  <div class="assignment"><span class="assignment-icon" aria-hidden="true">${item.icon}</span><div class="assignment-info"><strong>${item.title}</strong><small>${item.subject}</small></div><span class="score ${item.score === "Pending" ? "pending" : ""}">${item.score}</span></div>`).join("");
search.addEventListener("input", renderClasses);
term.addEventListener("change", () => { activeClasses = classesByTerm[term.value]; renderSummary(); renderClasses(); });
document.querySelector("#clear-search").addEventListener("click", () => { search.value = ""; renderClasses(); search.focus(); });
renderSummary();
renderClasses();
