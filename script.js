const API_BASE = "/.netlify/functions/schoolScore";

document.getElementById("loadBtn").addEventListener("click", async () => {
  const searchKeyword = document.getElementById("searchInput").value.trim();
  if(!searchKeyword) return alert("학교명을 입력하세요");

  const res = await fetch(API_BASE);
  const schools = await res.json();

  const filtered = schools.filter(s => s.name.includes(searchKeyword));
  const listDiv = document.getElementById("schoolList");
  listDiv.innerHTML = filtered.map(s => `
    <div class="school-card">
      <h3>${s.name}</h3>
      <p>주소: ${s.address}</p>
      <p>접근성 점수: ${s.accessibilityScore}</p>
      <p>엘리베이터 수: ${s.elevators}</p>
      <p>장애인 화장실 수: ${s.toilets}</p>
    </div>
  `).join("");
});
