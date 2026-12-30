# Howdy Texas

The Texas power grid, live: https://narasimha-31.github.io/howdy-texas

See where the power is being made right now, which way it moves along the high voltage lines, what it costs in each area and which lines are full.

## What you can see

- **Power source:** what is feeding each line, such as wind, solar, gas, coal or nuclear
- **Price:** the live price of power across the state, including when it drops below zero
- **Line size:** the grid by voltage, from 69 kV local lines to 345 kV highways
- **Full lines:** the lines ERCOT lists as full, their limits and what each one costs the grid
- **Past days:** play back any day since December 20, 2026
- **The rest:** batteries, links to other grids, frequency and temperatures

The map has 8,453 line sections, 4,522 stations and 795 power plants. About 2,000 of those line sections belong to other grids and are drawn in gray.

## The hard part

ERCOT runs most of the Texas grid and publishes a lot of live data, but not the live flow on every line. The map estimates it.

That meant matching ERCOT's short station codes to real places, sharing each fuel's live total between the plants that use it, and working out how the power spreads through thousands of connected lines, again and again through the day.

## How it is checked

ERCOT publishes the real flow on two big paths, out of West Texas and out of the Panhandle, when they are near their limits. Those readings are kept out of the estimate and used only to test it. The [sources page](https://narasimha-31.github.io/howdy-texas/about.html) shows the average miss on both.

It also says what is wrong or missing. Small lines and lines near cities are the least certain, and some full lines are not on the map yet.

## Live data

- Demand and frequency: under a minute
- Power by fuel, prices at each point, links to other grids, plants out of service: every 5 minutes
- Prices by area: every 15 minutes
- Full lines: every hour
- City temperatures from the National Weather Service: about once an hour

## Engineering

- The model runs all day and night in **Python** on one small **AWS** server.
- Visitors get their data through **CloudFront**, so a busy day does not slow down the server or send more requests to ERCOT.
- The page is plain **JavaScript** with **D3**, drawn on canvas so thousands of lines can move smoothly.
- It has its own layout for phones.

## Good to know

This repo holds the web page only. The model behind it is private.

This is an independent project. ERCOT did not make it or approve it. Do not use it for trading or operations.

The idea came from similar maps in Europe, including [50hertsia.fi](https://50hertsia.fi) and [380kv.eu](https://380kv.eu).

For the history behind the live view, see [ERCOT Grid Analytics](https://github.com/narasimha-31/ercot-grid-analytics).

Lines and substations: © OpenStreetMap contributors, Open Database License. Power plants: US Energy Information Administration and ERCOT.

© 2026 Narasimha Royal. All rights reserved. The map data and outside libraries keep their own licenses.
