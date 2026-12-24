async function loadCurrent() {
  const res = await fetch("/api/readings/current");
  const data = await res.json();
  if (data && data.temperature !== undefined) {
    document.getElementById("current-temp").textContent = data.temperature;
    document.getElementById("current-hum").textContent = data.humidity;
    document.getElementById("current-time").textContent = new Date(
      data.timestamp
    ).toLocaleString();
  }
}

async function loadLast24() {
  const res = await fetch("/api/readings/last24");
  const readings = await res.json();
  const tbody = document.getElementById("readings-table");
  tbody.innerHTML = "";

  readings.forEach((r) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${new Date(r.timestamp).toLocaleString()}</td>
      <td>${r.temperature}</td>
      <td>${r.humidity}</td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById("fetch-btn").addEventListener("click", async () => {
  await fetch("/api/readings/fetch-now", { method: "POST" });
  await loadCurrent();
  await loadLast24();
});

loadCurrent();
loadLast24();
