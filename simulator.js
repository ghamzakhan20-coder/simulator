// Vehicle Data Simulator (Parked Vehicle)
// Engine OFF + Fixed Location
// Run: node simulator.js

const API_URL =
  process.env.API_URL ||
  "https://fleet-2-0.onrender.com/api/vehicle-data";

const deviceId = "ESP32-001";

// Fixed Vehicle Location
const FIXED_LOCATION = {
  lat: 24.975794,
  lng: 67.046950,
};


function generateData() {
  return {
    deviceId,

    // Fixed GPS Coordinates
    latitude: FIXED_LOCATION.lat,
    longitude: FIXED_LOCATION.lng,

    // GPS Data
    speed: 0,
    altitude: 10,
    heading: 0,
    satellites: 10,

    // Engine OFF
    engineStatus: "OFF",
    rpm: 0,
    engineTemp: 35,
    fuelLevel: 72,
    batteryVoltage: 12.6,
    obdSpeed: 0,

    // No Fault Codes
    dtcCodes: [],
  };
}

async function sendData() {
  const payload = generateData();

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    console.log(
      `[${new Date().toLocaleTimeString()}] 📍 ${payload.latitude.toFixed(
        6
      )}, ${payload.longitude.toFixed(
        6
      )} | ENGINE OFF | PARKED | Fuel: ${
        payload.fuelLevel
      }% | Battery: ${payload.batteryVoltage}V`
    );

    if (!response.ok) {
      console.error("❌ Server Error:", response.status);
    }
  } catch (err) {
    console.error("❌ Failed:", err.message);
  }
}

console.log("🚗 Parked Vehicle Simulator Started");
console.log(`📡 API: ${API_URL}`);
console.log(
  `📍 Fixed Location: ${FIXED_LOCATION.lat}, ${FIXED_LOCATION.lng}`
);
console.log("🔴 Engine Status: OFF");
console.log("🅿️ Vehicle Status: PARKED");
console.log("🔄 Sending data every 2 seconds");

sendData();

// Send data every 2 seconds
setInterval(sendData, 2000);
