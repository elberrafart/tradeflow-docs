---
id: map-view
title: Map View
sidebar_position: 13
---

# Map View

The map view shows all your scheduled jobs as pins on an interactive map. Useful for planning routes, seeing job density in an area, and quickly navigating to a job site.

---

## Opening the map

1. Go to **Schedule**
2. Tap the **Map** toggle (next to Day / Week / Month)

All jobs with a known address appear as colored pins.

---

## Pin colors

Pins are color-coded by job status — the same colors used in the calendar:

| Color | Status |
|---|---|
| Blue | Scheduled |
| Yellow | Estimate |
| Green | Completed |
| Orange | In Progress |
| Red | Cancelled |

---

## Job popup

Tap any pin to open a popup with:

- Customer name
- Job type badge
- Scheduled date
- **View Job** link → opens the job detail page

---

## How addresses are geocoded

When you create or update a job with an address, TradeFlow automatically converts it to GPS coordinates (latitude/longitude) using the OpenStreetMap Nominatim geocoder. This happens in the background — the pin appears on the map shortly after the job is saved.

If a job is missing a pin, check that the address is filled in correctly and try editing and re-saving the job.

:::info No API key needed
The map uses Leaflet + OpenStreetMap, which are free and open-source with no API key required.
:::
