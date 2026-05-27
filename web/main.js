const REFRESH_MS = 1000;

const statusEl = document.getElementById("status");
const valueDisplay = document.getElementById("valueDisplay");
const valueTime = document.getElementById("valueTime");
const runSwitch = document.getElementById("runSwitch");
const switchLabel = document.getElementById("switchLabel");
let refreshTimer = null;

async function refreshValue() {
  try {
    const payload = await eel.get_sensor_data()();
    const value = payload.value;
    const label = payload.label;
    const running = payload.running;

    runSwitch.checked = running;
    switchLabel.textContent = running ? "Streaming" : "Stopped";

    if (value != null) {
      valueDisplay.textContent = value;
      valueTime.textContent = label || "—";
    } else {
      valueDisplay.textContent = "—";
      valueTime.textContent = "—";
    }

    if (!running) {
      statusEl.textContent =
        value != null
          ? `Paused · last: ${label} · value: ${value}`
          : "Paused · no data yet";
    } else {
      statusEl.textContent =
        value != null
          ? `Last update: ${label} · value: ${value}`
          : "Waiting for first sample…";
    }
  } catch (err) {
    statusEl.textContent = "Error fetching data: " + err;
  }
}

function startRefreshTimer() {
  if (refreshTimer) return;
  refreshTimer = setInterval(refreshValue, REFRESH_MS);
}

function stopRefreshTimer() {
  if (!refreshTimer) return;
  clearInterval(refreshTimer);
  refreshTimer = null;
}

async function setStreaming(running) {
  await eel.set_running(running)();
  runSwitch.checked = running;
  switchLabel.textContent = running ? "Streaming" : "Stopped";
  if (running) {
    startRefreshTimer();
    refreshValue();
  } else {
    stopRefreshTimer();
    refreshValue();
  }
}

runSwitch.addEventListener("change", () => {
  setStreaming(runSwitch.checked);
});

window.addEventListener("load", async () => {
  const running = await eel.get_running()();
  runSwitch.checked = running;
  switchLabel.textContent = running ? "Streaming" : "Stopped";
  refreshValue();
  if (running) startRefreshTimer();
});
