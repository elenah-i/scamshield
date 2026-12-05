// All report data goes through this file.
//
// WEEKS 9 AND 10: this uses the sample reports in memory, so every screen can be built and tested.
// WEEKS 11 AND 12: we replace the inside of these four functions with Firestore.
// The function names and what they return stay the same, so the screens do not change.

import { SAMPLE_REPORTS } from "../data/sampleReports";

let reports = [...SAMPLE_REPORTS];

// Pretend the internet takes a moment, so loading spinners can be tested now.
const wait = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));

export const RISK = {
  none: { key: "none", label: "No reports yet" },
  suspicious: { key: "suspicious", label: "Suspicious" },
  scam: { key: "scam", label: "Likely scam" },
};

export function riskFromCount(count) {
  if (count >= 3) return RISK.scam;
  if (count >= 1) return RISK.suspicious;
  return RISK.none;
}

// Feature 2: how many people reported this value, and what they said.
export async function checkValue(type, value) {
  await wait();
  const matching = reports
    .filter((r) => r.type === type && r.value === value)
    .sort((a, b) => b.createdAt - a.createdAt);

  const categoryCounts = {};
  matching.forEach((r) => {
    categoryCounts[r.category] = (categoryCounts[r.category] || 0) + 1;
  });
  const topCategory = Object.keys(categoryCounts).sort((a, b) => categoryCounts[b] - categoryCounts[a])[0] || null;

  return {
    type,
    value,
    count: matching.length,
    risk: riskFromCount(matching.length),
    topCategory,
    latest: matching.slice(0, 3),
  };
}

// Feature 3: save a report. One user can report a value only once.
export async function submitReport({ type, value, category, description, userId }) {
  await wait();
  const alreadyReported = reports.some((r) => r.type === type && r.value === value && r.userId === userId);
  if (alreadyReported) {
    const error = new Error("You have already reported this.");
    error.code = "already-reported";
    throw error;
  }
  const report = {
    id: `${Date.now()}`,
    type,
    value,
    category,
    description: description.trim(),
    userId,
    createdAt: Date.now(),
    isSample: false,
  };
  reports = [report, ...reports];
  return report;
}

// Feature 5: the latest 30 reports, newest first, optionally one category only.
export async function getFeed(category = "all") {
  await wait();
  return reports
    .filter((r) => category === "all" || r.category === category)
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 30);
}
