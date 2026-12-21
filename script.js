const districtsData = [
  {
    name: "Sangrur",
    status: "Over-Exploited",
    depthMeters: 36,
    annualDropCm: 95,
    note: "Highest density of deep submersible pumps; intensive paddy-wheat cycle."
  },
  {
    name: "Patiala",
    status: "Over-Exploited",
    depthMeters: 32,
    annualDropCm: 85,
    note: "Rapid aquifer decline across nearly all blocks."
  },
  {
    name: "Ludhiana",
    status: "Over-Exploited",
    depthMeters: 29,
    annualDropCm: 75,
    note: "Combined agricultural and urban/industrial extraction."
  },
  {
    name: "Moga",
    status: "Over-Exploited",
    depthMeters: 31,
    annualDropCm: 80,
    note: "Heavy reliance on groundwater due to limited canal reach."
  },
  {
    name: "Jalandhar",
    status: "Over-Exploited",
    depthMeters: 27,
    annualDropCm: 70,
    note: "High extraction in central Doaba belt."
  },
  {
    name: "Amritsar",
    status: "Critical",
    depthMeters: 22,
    annualDropCm: 55,
    note: "Moderate-to-high stress; DSR adoption growing."
  },
  {
    name: "Bathinda",
    status: "Critical",
    depthMeters: 20,
    annualDropCm: 50,
    note: "Mixed canal and groundwater use; salinity issues in pockets."
  },
  {
    name: "Ferozepur",
    status: "Semi-Critical",
    depthMeters: 15,
    annualDropCm: 35,
    note: "Better surface water support from river/canal systems."
  }
];

const districtGrid = document.getElementById("districtGrid");
const districtSearch = document.getElementById("districtSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const depthChart = document.getElementById("depthChart");

const acresInput = document.getElementById("acresInput");
const acresValue = document.getElementById("acresValue");
const practiceSelect = document.getElementById("practiceSelect");
const waterSavedOutput = document.getElementById("waterSavedOutput");
const householdsOutput = document.getElementById("householdsOutput");

let activeFilter = "all";

function renderDistricts() {
  const query = districtSearch.value.trim().toLowerCase();
  const filtered = districtsData.filter((d) => {
    const matchesFilter = activeFilter === "all" || d.status === activeFilter;
    const matchesQuery = d.name.toLowerCase().includes(query);
    return matchesFilter && matchesQuery;
  });

  if (filtered.length === 0) {
    districtGrid.innerHTML = `<p class="district-meta">No districts match your search.</p>`;
    return;
  }

  districtGrid.innerHTML = filtered
    .map(
      (d) => `
      <article class="district-card">
        <div class="district-top">
          <h3>${d.name}</h3>
          <span class="status-pill status-${d.status}">${d.status}</span>
        </div>
        <p class="district-meta"><strong>Water Table Depth:</strong> ~${d.depthMeters} m</p>
        <p class="district-meta"><strong>Annual Decline:</strong> ~${d.annualDropCm} cm/year</p>
        <p class="district-meta">${d.note}</p>
      </article>
    `
    )
    .join("");
}

function renderDepthChart() {
  const maxDepth = Math.max(...districtsData.map((d) => d.depthMeters));
  depthChart.innerHTML = districtsData
    .slice()
    .sort((a, b) => b.depthMeters - a.depthMeters)
    .map((d) => {
      const widthPct = Math.round((d.depthMeters / maxDepth) * 100);
      return `
        <div class="bar-row">
          <span class="bar-label">${d.name}</span>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${widthPct}%"></div>
          </div>
          <span class="bar-value">${d.depthMeters} m</span>
        </div>
      `;
    })
    .join("");
}

function updateSimulator() {
  const acres = Number(acresInput.value);
  acresValue.textContent = acres;

  // Baseline paddy irrigation ~ 5.5 million liters per acre per season
  const baselineLitersPerAcre = 5500000;
  const savingsRates = {
    dsr: 0.18,
    drip: 0.35,
    diversify: 0.55
  };

  const rate = savingsRates[practiceSelect.value] || 0.18;
  const savedLiters = acres * baselineLitersPerAcre * rate;
  const savedMillionLiters = (savedLiters / 1000000).toFixed(2);

  // Average household ~ 150,000 liters/year
  const householdsSupported = Math.round(savedLiters / 150000);

  waterSavedOutput.textContent = savedMillionLiters;
  householdsOutput.textContent = householdsSupported.toLocaleString("en-IN");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderDistricts();
  });
});

districtSearch.addEventListener("input", renderDistricts);
acresInput.addEventListener("input", updateSimulator);
practiceSelect.addEventListener("change", updateSimulator);

renderDistricts();
renderDepthChart();
updateSimulator();
