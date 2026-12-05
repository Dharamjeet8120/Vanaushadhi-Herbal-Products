import api from "./api";

// Company details: { companyName, tagline, address, phone, alternatePhone, whatsapp, email,
//                    workingHours, mapUrl, gstNumber, iecNumber }
export async function fetchSettings() {
  const response = await api.get("/settings");
  return response.data || {};
}

export async function saveSettings(settings) {
  const response = await api.put("/settings", settings);
  return response.data;
}
