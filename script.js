const readinessCopy = {
  0: ["High Risk", "Start by reviewing version control, market localization, and classification consistency."],
  1: ["High Risk", "Your SDS program likely needs immediate remediation across localization, review cadence, or global harmonization."],
  2: ["Moderate Risk", "Several core practices are present, but gaps may remain across regional compliance and lifecycle governance."],
  3: ["Moderate Risk", "Your program is progressing. A targeted SDS gap assessment can validate the remaining risk areas."],
  4: ["Compliant", "Your answers suggest a mature SDS program. Continue monitoring regulatory change and supplier data quality."]
};

const regions = {
  "Europe": {
    title: "REACH and CLP SDS Requirements",
    ghs: "EU CLP adaptation to technical progress.",
    language: "Member-state language requirements apply.",
    label: "CLP labels with hazard pictograms, signal words, H/P statements, and supplemental EU information."
  },
  "UK": {
    title: "UK REACH and GB CLP",
    ghs: "GB CLP alignment with UK-specific updates.",
    language: "English, with UK supplier and emergency details.",
    label: "GB CLP hazard communication and local supplier identification."
  },
  "USA": {
    title: "OSHA HazCom Safety Data Sheets",
    ghs: "OSHA HazCom GHS-aligned classification requirements.",
    language: "English for workplace hazard communication.",
    label: "OSHA HazCom labels, pictograms, signal words, and hazard statements."
  },
  "Canada": {
    title: "WHMIS SDS Compliance",
    ghs: "WHMIS requirements aligned with Canadian hazard communication rules.",
    language: "English and French requirements commonly apply.",
    label: "WHMIS supplier labels and workplace label requirements."
  },
  "LATAM": {
    title: "LATAM SDS Localization",
    ghs: "Country-specific GHS adoptions across Brazil, Mexico, Chile, and other markets.",
    language: "Spanish or Portuguese localization depending on destination market.",
    label: "Local language labels with country-specific hazard and supplier details."
  },
  "Asia-Pacific": {
    title: "Asia-Pacific GHS Requirements",
    ghs: "China GHS, K-REACH, Japan ISHL, Australia WHS, ASEAN GHS, and other local frameworks.",
    language: "Local language requirements vary by country.",
    label: "Market-specific labeling, emergency, and transport information."
  },
  "Middle East": {
    title: "GCC and Middle East SDS Requirements",
    ghs: "GCC GHS and country-specific chemical safety obligations.",
    language: "English and Arabic expectations may apply by market.",
    label: "Local importer, label, and emergency response requirements."
  },
  "Africa": {
    title: "African SDS Compliance",
    ghs: "Country-specific GHS implementation, including South Africa and other regional requirements.",
    language: "Language requirements depend on destination country and customer expectations.",
    label: "Localized labels and workplace hazard communication requirements."
  }
};

const departments = {
  "Regulatory Affairs": "Maintain compliance across global markets with current SDSs, harmonized classifications, and traceable decisions.",
  "EHS": "Enhance workplace safety, emergency preparedness, PPE guidance, and employee hazard communication.",
  "R&D": "Support safer formulation decisions with early hazard screening and classification insight.",
  "Manufacturing": "Improve safe handling, storage, exposure controls, and production-floor communication.",
  "Procurement": "Validate supplier compliance, raw material data completeness, and documentation readiness.",
  "Logistics": "Support transport classification, labeling, distribution, and cross-border shipment documentation.",
  "Quality": "Strengthen version control, audit readiness, customer documentation, and data consistency."
};

const industries = {
  "Chemicals": "Portfolio harmonization, supplier data validation, multilingual SDS management, and audit-ready documentation.",
  "Specialty Chemicals": "Complex mixtures, proprietary formulations, frequent formulation changes, and customer-specific SDS expectations.",
  "Consumer Products": "Ingredient disclosure, regional labeling, customer safety documentation, and market-specific localization.",
  "Industrial Chemicals": "Workplace exposure controls, transport classifications, PPE guidance, and operational hazard communication.",
  "Cleaning Products": "Mixture classification, fragrance and surfactant data, consumer and workplace use scenarios, and label alignment.",
  "Agrochemicals": "Active ingredient documentation, environmental hazard communication, local registration links, and stewardship needs.",
  "Life Sciences": "High-quality safety documentation for laboratory, manufacturing, and regulated supply chain environments."
};

document.querySelectorAll(".assessment input").forEach((input) => {
  input.addEventListener("change", () => {
    const score = document.querySelectorAll(".assessment input:checked").length;
    const [label, message] = readinessCopy[score];
    const result = document.querySelector("#assessment-result");
    result.className = "result-card";
    if (label === "Moderate Risk") result.classList.add("moderate");
    if (label === "Compliant") result.classList.add("compliant");
    result.querySelector("strong").textContent = label;
    result.querySelector("p").textContent = message;
  });
});

document.querySelectorAll(".lifecycle button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".lifecycle button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#lifecycle-detail").textContent = button.dataset.detail;
  });
});

document.querySelectorAll(".region").forEach((button) => {
  button.addEventListener("click", () => {
    const data = regions[button.dataset.region];
    document.querySelectorAll(".region").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#region-card").innerHTML = `
      <span>${button.dataset.region}</span>
      <h3>${data.title}</h3>
      <p><strong>GHS version:</strong> ${data.ghs}</p>
      <p><strong>Language:</strong> ${data.language}</p>
      <p><strong>Labels:</strong> ${data.label}</p>
    `;
  });
});

document.querySelectorAll(".challenge").forEach((button) => {
  button.addEventListener("click", () => button.classList.toggle("open"));
});

function bindTabs(buttonSelector, contentSelector, dataMap, dataKey) {
  document.querySelectorAll(buttonSelector).forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(buttonSelector).forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const label = button.dataset[dataKey];
      document.querySelector(contentSelector).innerHTML = `<h3>${label}</h3><p>${dataMap[label]}</p>`;
    });
  });
}

bindTabs(".selector-tabs button", "#dept-content", departments, "dept");
bindTabs(".industry-tabs button", "#industry-panel", industries, "industry");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("reveal");
  });
}, { threshold: 0.22 });

document.querySelectorAll(".workflow li").forEach((item) => revealObserver.observe(item));

document.querySelector(".lead-form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.querySelector(".form-note").textContent = "Thank you. Your SDS compliance request is ready to route to the regulatory team.";
});
