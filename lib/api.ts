import { Patient } from "./types";

const API_URL = "https://fedskillstest.coalitiontechnologies.workers.dev";

function buildAuthHeader(): string {
  const username = process.env.API_USERNAME;
  const password = process.env.API_PASSWORD;

  if (!username || !password) {
    throw new Error("API_USERNAME and API_PASSWORD must be set in .env.local");
  }

  const token = Buffer.from(`${username}:${password}`).toString("base64");
  return `Basic ${token}`;
}

export async function getPatients(): Promise<Patient[]> {
  const res = await fetch(API_URL, {
    headers: {
      Authorization: buildAuthHeader(),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`API request failed: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function getJessicaTaylor(): Promise<Patient> {
  const patients = await getPatients();
  const jessica = patients.find((p) => p.name === "Jessica Taylor");

  if (!jessica) {
    throw new Error("Jessica Taylor not found in API response");
  }

  return jessica;
}
