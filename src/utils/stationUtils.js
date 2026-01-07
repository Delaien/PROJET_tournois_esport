import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, '../../data/stations.json');

export function findStationById(stations, id) {
  return stations.find(s => s.id === id);
}

export function filterByStatus(stations, status) {
  if (!status) return stations;
  return stations.filter(s => s.status === status);
}

export function generateStationId(stations) {
  if (stations.length === 0) return 1;
  return Math.max(...stations.map(s => s.id)) + 1;
}

export function validateStation(station) {
  const errors = [];

  if (!station.name) errors.push("name is required");
  if (!station.specs) errors.push("specs is required");
  if (!station.peripherals) errors.push("peripherals is required");

  if (!station.status || !["available", "maintenance", "booked"].includes(station.status)) {
    errors.push("status must be available / maintenance / booked");
  }

  return errors;
}

export async function loadStations() {
  const data = await fs.readFile(filePath, "utf8");
  return JSON.parse(data);
}

export async function saveStations(stations) {
  const json = JSON.stringify(stations, null, 2);
  await fs.writeFile(filePath, json, "utf8");
}
