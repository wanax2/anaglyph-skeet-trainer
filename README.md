# Anaglyph 3D Skeet Eye-Tracking Trainer

A single-file web app for practising visual tracking of clay targets with red/cyan anaglyph glasses. Open `index.html` in a browser, ideally full screen on a wide TV.

## Features

- Stereoscopic rendering: separate left and right eye buffers, composited through an adjustable RGB matrix (-100% to +100% per channel, plus a black-level offset)
- High House and Low House arcs modelled on classic dry-fire posters, with doubles and auto-random modes
- Simulated flight: gravity, quadratic drag and disc lift, integrated at 240 Hz, with a motion-blur streak
- Playback speed from 0.20× to 2.50× (1.00× is real time), and a toggle to end each flight at the shooting boundary
- Toggleable poster guides (hold points, break marker), range horizon and grid, and motion trail
- Calibration presets: Standard R/C, Ghost Cancel, Reset 0%
- Station views: watch both houses from any of the eight skeet stations, laid out to regulation field dimensions, or keep the side-on poster view
- Other presentations: trap, rabbit, springing teal, high crosser and incomer, with standard, midi, mini and battue targets
- Wind (direction and speed, or random gusts) acting on the simulated flight, and target variation in launch speed, elevation and angle
- Drills: regulation 25-target skeet round, singles at one station, random stations and a sporting mix, each with a summary
- 2D mode for use without glasses
- Lead trainer: marks where to point so the shot and the bird arrive together, with the lead in feet, for a chosen muzzle speed
- Tap a bird (or its lead point) to break it; the pieces fly on under the same physics
- Sound: trap arm, breaking clay and a next-target cue in drills
- Backgrounds (night range, clear sky, overcast, treeline) and clay colours (orange, black, white, green)
- Custom target editor: set trap position, height, direction, elevation and speed, and save targets by name
- Settings and saved targets are remembered in the browser

## Controls

| Key | Action |
| --- | --- |
| Space (or tap the scene) | Pull a clay |
| G | Toggle guides |
| D | Toggle 2D mode |
| H | Show or hide the control drawer |
| F | Fullscreen |

## Flight model

Each clay is a spin-stabilised disc whose attitude stays fixed in space, so its angle of attack grows as the path falls away and it glides. The lift and drag coefficients are frisbee-like values (see `tools/physics.js`); they are not measured clay-target data. With them, a trap target thrown at 42 mph and 9.5 ft high at 30 ft carries 50 yd, which matches the regulation setting.

Launch speed and elevation for each presentation are solved by `tools/calibrate.js` (run `node tools/calibrate.js`) so that, in still air, skeet targets pass 15 ft above the crossing point and carry 60 yd, and trap targets meet the figures above. The poster view keeps its drawn arcs and takes its timing and wind deviations from the same simulation.

The lead trainer assumes shot that slows with range as `speed = muzzle / (1 + 0.0251 × metres)`, which gives about 0.06 s to 20 yd and 0.15 s to 40 yd at 1200 ft/s. That is an approximation of typical target-load tables, not data for a specific cartridge.

Tailwind CSS loads from its CDN; everything else is in the one file.
