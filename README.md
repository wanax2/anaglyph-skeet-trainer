# Anaglyph 3D Skeet Eye-Tracking Trainer

A single-file web app for practising visual tracking of clay targets with red/cyan anaglyph glasses. Open `index.html` in a browser, ideally full screen on a wide TV.

## Features

- Stereoscopic rendering: separate left and right eye buffers, composited through an adjustable RGB matrix (-100% to +100% per channel, plus a black-level offset)
- High House and Low House arcs modelled on classic dry-fire posters, with doubles and auto-random modes
- Exponential drag so clays leave the house fast and slow across the arc, with a motion-blur streak
- Speed presets from slow practice to fast sporting clays, a True FOV timing toggle and a 0.20×–2.50× multiplier
- Toggleable poster guides (hold points, break marker), range horizon and grid, and motion trail
- Calibration presets: Standard R/C, Ghost Cancel, Reset 0%
- Station views: watch both houses from any of the eight skeet stations, laid out to regulation field dimensions, or keep the side-on poster view
- Other presentations: trap, rabbit, springing teal, high crosser and incomer, with standard, midi, mini and battue targets
- Wind (direction and speed, or random gusts) and target variation in height, angle and speed
- Drills: regulation 25-target skeet round, singles at one station, random stations and a sporting mix, each with a summary
- 2D mode for use without glasses

## Controls

| Key | Action |
| --- | --- |
| Space (or tap the scene) | Pull a clay |
| G | Toggle guides |
| D | Toggle 2D mode |
| H | Show or hide the control drawer |
| F | Fullscreen |

Tailwind CSS loads from its CDN; everything else is in the one file.
