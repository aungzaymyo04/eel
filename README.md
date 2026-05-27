# Eel live graph (Chrome)

Python backend sends dummy data every second; the browser chart refreshes every second via Eel.

## Setup

```bash
pip install -r requirements.txt
```

## Run

```bash
python main.py
```

Opens in Chrome. Use the **Streaming** switch to start or stop dummy data (and chart polling). While on, a new point is added every second and the chart refreshes every 1s.
