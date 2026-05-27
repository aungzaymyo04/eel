import math
import random
import threading
import time
import eel

_current_value: float | None = None
_current_label: str | None = None
_lock = threading.Lock()
_running = True
_sample_index = 0

def _dummy_data_loop() -> None:
    """Generate one new data point every second while running."""
    global _current_value, _current_label, _sample_inde
    while True:
        with _lock:
            running = _running
            if running:
                t = _sample_index
                _sample_index += 1
        if not running:
            time.sleep(0.2)
            continue

        value = round(50 + 30 * math.sin(t * 0.5) + random.uniform(-8, 8), 2)
        label = time.strftime("%H:%M:%S")
        with _lock:
            _current_value = value
            _current_label = label
        time.sleep(1)

@eel.expose
def set_running(running: bool) -> bool:
    """Start or stop the dummy data stream."""
    global _running
    with _lock:
        _running = running
        return _running

@eel.expose
def get_running() -> bool:
    with _lock:
        return _running

@eel.expose
def get_sensor_data() -> dict:
    """Called from the browser every second to refresh the displayed value."""
    with _lock:
        return {
            "value": _current_value,
            "label": _current_label,
            "running": _running,
        }

def main() -> None:

    eel.init("web")
    thread = threading.Thread(target=_dummy_data_loop, daemon=True)
    thread.start()
    eel.start("index.html", mode="chrome", size=(900, 600))

if __name__ == "__main__":
    main()

