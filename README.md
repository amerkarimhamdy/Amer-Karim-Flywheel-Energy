# Amer Karim — Flywheel Energy (طاقة العجلة الدوارة)

An Arabic machine-design page: the energy a spinning flywheel stores, the energy it gives back when its speed drops, and the mass a wanted energy needs. Friction Brake throws energy away; a flywheel is the same rotating inertia used to keep it.

Live page: https://amerkarimhamdy.github.io/Amer-Karim-Flywheel-Energy/

## What it does

**Card 1 — the stored energy.** With moment of inertia I = m k² and angular speed ω = 2πN/60,

    E = ½ I ω²

A 200 kg wheel with a 0.6 m radius of gyration at 3000 rpm has I = 72 kg·m², ω = 314.16 rad/s and stores 3553 kJ.

**Card 2 — the energy it gives back.** When the speed falls from N₁ to N₂,

    ΔE = ½ I (ω₁² − ω₂²)

and dropping from 3000 to 2700 rpm releases 675.2 kJ, a coefficient of fluctuation of 0.1053 on the mean speed.

**Card 3 — the mass a wanted energy needs.** Turned round,

    m = 2E / (k² ω²)

and 3553 kJ at 3000 rpm with k = 0.6 m asks for 200 kg, which put back into card one returns the same energy.

## Refusals (all in Arabic)

- A mass, a radius of gyration, a speed or a wanted energy of zero or less.
- A final speed not below the initial one.
- Anything that is not a number.

## Limits

- A rigid rotor on a rigid shaft. No shaft flexibility, no whirl, no critical speed and no bearing loss, and the page does not say whether the wheel can survive 3000 rpm at all.
- No material stress check. The energy stored goes with the square of the rim speed and so does the stress, and a real flywheel design is limited by the material's strength, which the page never looks at.
- The energy is the whole rotor's. No hub, no shaft and no added inertia from the load are included unless they are put into the mass and radius of gyration.
- The coefficient of fluctuation is reported, not used: the page does not size a wheel to a stated speed regulation, and it does not model a flywheel on a reciprocating engine.
- No aerodynamic drag and no windage. A fast wheel in air loses energy continuously, and the page reports only the change between two speeds.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.