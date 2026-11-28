# ORBIT (prototype)

A one-button arcade toy. Hold click or SPACE to be pulled toward the sun. Release to fly in a straight line. Fly through all 3 rings to clear a round. Touch the sun or run out of time and you lose. Screen edges wrap around.

Each round the rings are placed by a small solver that only keeps layouts it can clear. Rings shrink every round (down to a minimum). The clock starts at 25 s and adds 6 s per round. Best score is saved in your browser. M mutes.

## Honest status
This is a prototype made with AI assistance. What was checked, by scripts only:
- The layout generator found a clearable layout in 15 of 15 tries for rounds 1, 3, 5 and 8.
- In Chrome, a script that replays the generator's own plan with real mouse events cleared 6 rounds in a row, with timing errors of about -4 to +42 ms.
- Losing to the sun, losing to the clock and restarting work.

What was NOT checked: whether it is fun, how hard it is for a person, whether a new player understands it, and how the sounds sound (nobody has listened to them). The 25 s clock, the 6 s bonus and the ring sizes are untested guesses. Layout variety is not difficulty.

## Run
Open index.html in a browser. No build step, no dependencies.

License: MIT.

Play in the browser: https://maficonstruct.itch.io/orbit or https://maficonstruct.github.io/orbit/
