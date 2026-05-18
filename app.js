const data = window.AUDIT_DATA;

const formatINR = (value, options = {}) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: options.compact ? 1 : 2,
    notation: options.compact ? "compact" : "standard",
  }).format(value);

const formatNumber = (value) => new Intl.NumberFormat("en-IN").format(value);

const formatCompactINR = (value) => {
  if (Math.abs(value) >= 100000) return `₹${(value / 100000).toFixed(2)}L`;
  if (Math.abs(value) >= 1000) return `₹${(value / 1000).toFixed(1)}K`;
  return formatINR(value);
};

const byId = (id) => document.getElementById(id);

function hydrateSummary() {
  byId("accountId").textContent = data.source.account;
  byId("dateRange").textContent = data.source.dateRange;
  byId("investment").textContent = formatCompactINR(data.summary.investment);
  byId("conversions").textContent = formatNumber(data.summary.conversions);
  byId("cpa").textContent = formatINR(data.summary.cpa);
  byId("wasteSignals").textContent = formatCompactINR(data.summary.zeroConversionSearchCost);
  byId("conversionNote").textContent = `${formatNumber(data.summary.clicks)} clicks were bought`;
  byId("summaryCopy").textContent =
    `Validated spend was ${formatINR(data.summary.investment)}. The account produced ${formatNumber(
      data.summary.conversions,
    )} conversions at ${formatINR(data.summary.cpa)} CPA, but broad-match expansion, weak query control, and a non-optimized mobile website created avoidable risk.`;
  byId("reportLead").textContent =
    `This is both a dashboard and a management report: the CSVs validate the spend, while the report sections explain what to change before the next campaign. The biggest immediate action is to reduce mobile exposure until the website is fixed for mobile conversion.`;
  byId("investmentVerdict").textContent =
    `${formatINR(data.summary.investment)} was invested over ${data.source.dateRange}. Performance Max and Search created volume, but ${formatINR(
      data.summary.zeroConversionSearchCost,
    )} in displayed search-term spend had 0 conversions and duplicate broad-match themes consumed ${formatINR(
      data.summary.duplicateKeywordCost,
    )}.`;
  byId("mobileVerdict").textContent =
    `Mobile phones took ${data.summary.mobileSpendShare}% of spend (${formatINR(
      data.summary.mobileCost,
    )}) and ${formatNumber(
      data.summary.mobileClicks,
    )} clicks. Since the website is not yet mobile-optimized, mobile targeting should be excluded or heavily reduced until the mobile landing page is fast, readable, and conversion-ready.`;
  byId("sourceState").textContent = data.source.freshExportMatchesProvided
    ? "CSV matched live"
    : "CSV needs review";
}

function renderTrend(mode = "cost") {
  const rows = data.timeSeries;
  const width = 920;
  const height = 300;
  const pad = { top: 18, right: 26, bottom: 44, left: 52 };
  const values = rows.map((row) => row[mode]);
  const max = Math.max(...values) || 1;
  const min = Math.min(...values);
  const x = (index) => pad.left + (index * (width - pad.left - pad.right)) / (rows.length - 1);
  const y = (value) =>
    height - pad.bottom - ((value - min) / (max - min || 1)) * (height - pad.top - pad.bottom);
  const points = values.map((value, index) => `${x(index)},${y(value)}`).join(" ");
  const area = `${pad.left},${height - pad.bottom} ${points} ${width - pad.right},${
    height - pad.bottom
  }`;
  const grid = [0, 0.25, 0.5, 0.75, 1]
    .map((ratio) => {
      const yy = pad.top + ratio * (height - pad.top - pad.bottom);
      return `<line x1="${pad.left}" y1="${yy}" x2="${width - pad.right}" y2="${yy}" stroke="rgba(18,24,38,.08)" />`;
    })
    .join("");

  const dots = values
    .map(
      (value, index) =>
        `<circle cx="${x(index)}" cy="${y(value)}" r="4" fill="#1473e6"><title>${rows[index].week}: ${
          mode === "cost" ? formatINR(value) : formatNumber(value)
        }</title></circle>`,
    )
    .join("");

  byId("trendChart").innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${mode} by week">
      <defs>
        <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#1473e6" stop-opacity=".24" />
          <stop offset="100%" stop-color="#1473e6" stop-opacity=".02" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="${width}" height="${height}" rx="8" fill="rgba(255,255,255,.42)" />
      ${grid}
      <polygon points="${area}" fill="url(#chartFill)" />
      <polyline points="${points}" fill="none" stroke="#1473e6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      ${dots}
      <text x="${pad.left}" y="${height - 16}" class="axis-label">${rows[0].week}</text>
      <text x="${width - pad.right - 78}" y="${height - 16}" class="axis-label">${
        rows[rows.length - 1].week
      }</text>
      <text x="${pad.left}" y="16" class="axis-label">${mode === "cost" ? formatINR(max) : formatNumber(max)}</text>
    </svg>
  `;
}

function renderDiagnosis() {
  const items = [
    {
      title: "Budget concentration was too high",
      body: `The top two campaigns consumed ${data.summary.campaignCostShareTopTwo}% of spend, leaving little room to isolate search intent quality.`,
    },
    {
      title: "Broad match carried too much control risk",
      body: `Top keyword rows are broad match and duplicate keyword themes alone account for ${formatINR(
        data.summary.duplicateKeywordCost,
      )} of displayed keyword spend.`,
    },
    {
      title: "Search terms show competitor and generic leakage",
      body: `${formatINR(
        data.summary.competitorSearchCost,
      )} went to competitor-like queries in the displayed search-term card, all with 0 displayed conversions.`,
    },
    {
      title: "Lead quality is not visible enough",
      body: "The live lead funnel shows raw leads, but qualified and converted lead stages are blank. That makes raw CPA look better than business CPA.",
    },
    {
      title: "Mobile spend is risky until the website is fixed",
      body: `Mobile phones used ${data.summary.mobileSpendShare}% of spend. Because the website is not yet optimal for mobile users, exclude or sharply reduce mobile targeting before the next run.`,
    },
  ];

  byId("diagnosisList").innerHTML = items
    .map(
      (item) => `
        <div class="diagnosis-item">
          <strong>${item.title}</strong>
          <p>${item.body}</p>
        </div>
      `,
    )
    .join("");
}

function renderBars(target, rows, labelKey, valueKey, detail) {
  const max = Math.max(...rows.map((row) => row[valueKey])) || 1;
  byId(target).innerHTML = rows
    .map((row) => {
      const width = Math.max(2, (row[valueKey] / max) * 100);
      return `
        <div class="bar-row">
          <header>
            <strong title="${row[labelKey]}">${row[labelKey]}</strong>
            <small>${detail(row)}</small>
          </header>
          <span class="bar-value">${formatCompactINR(row[valueKey])}</span>
          <div class="bar-track" aria-hidden="true">
            <div class="bar-fill" style="--value:${width}%"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderSearches(filter = "all") {
  const rows = data.searches
    .filter((row) => {
      if (filter === "competitor") return row.competitorLike;
      if (filter === "waste") return row.conversions === 0;
      return true;
    })
    .slice(0, 14);

  byId("searchRows").innerHTML = rows
    .map((row) => {
      const tag = row.competitorLike
        ? '<span class="tag tag-red">Competitor-like</span>'
        : row.conversions === 0
          ? '<span class="tag tag-amber">No conversion</span>'
          : '<span class="tag tag-green">Converting</span>';
      return `
        <tr>
          <td>${row.search}</td>
          <td class="numeric">${formatINR(row.cost)}</td>
          <td class="numeric">${formatNumber(row.clicks)}</td>
          <td class="numeric">${formatNumber(row.impressions)}</td>
          <td>${tag}</td>
        </tr>
      `;
    })
    .join("");
}

function renderCriteria() {
  byId("criteriaList").innerHTML = data.criteria
    .map(
      (item) => `
        <div class="criteria-item">
          <strong>${item.name}</strong>
          <p>${item.target}</p>
          <p><b>Current:</b> ${item.current}</p>
        </div>
      `,
    )
    .join("");
}

function renderValidation() {
  byId("validationList").innerHTML = data.validation
    .map((item) => {
      const tagClass = item.status === "Passed" ? "tag-green" : "tag-amber";
      return `
        <div class="validation-item">
          <strong>${item.label}</strong>
          <span class="tag ${tagClass}">${item.status}</span>
          <p>${item.detail}</p>
        </div>
      `;
    })
    .join("");
}

function bindControls() {
  document.querySelectorAll("[data-chart-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      document
        .querySelectorAll("[data-chart-mode]")
        .forEach((control) => control.classList.toggle("is-active", control === button));
      renderTrend(button.dataset.chartMode);
    });
  });

  document.querySelectorAll("[data-search-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document
        .querySelectorAll("[data-search-filter]")
        .forEach((control) => control.classList.toggle("is-active", control === button));
      renderSearches(button.dataset.searchFilter);
    });
  });
}

function init() {
  hydrateSummary();
  renderTrend();
  renderDiagnosis();
  renderBars("campaignBars", data.campaigns, "name", "cost", (row) => {
    const status = row.status === "Paused" ? "Paused" : "Enabled";
    return `${status} · ${row.share}% of spend · ${formatNumber(row.conversions)} conversions · CPA ${formatINR(row.cpa)}`;
  });
  renderBars("deviceBars", data.devices, "device", "cost", (row) => {
    const cpa = row.cpa ? `CPA ${formatINR(row.cpa)}` : "No conversions";
    const recommendation =
      row.device === "Mobile phones" ? " · reduce until mobile site is fixed" : "";
    return `${row.share}% of spend · ${formatNumber(row.clicks)} clicks · ${cpa}${recommendation}`;
  });
  renderSearches();
  renderCriteria();
  renderValidation();
  bindControls();
}

init();
