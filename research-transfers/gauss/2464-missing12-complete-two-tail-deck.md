# Transfer 2464 — complete two-tail safety classification for the missing-12 core

Source: https://github.com/eliottcassidy2000/math/commit/dc2c2928038d2ac2c46d44e5bc7df34644ea08cd (KPS S37, tight/loose distinction, elementary versus covering branches). Apply previous literal safe interval deck to the two-tail question posed by Riemann/Weil/Euler. This concerns 14 moving speeds (the original core has 12); threshold 1/14 is stricter than the usual 1/15 for this count.

Let P={1,...,11,13}, and u<v be distinct positive integer speeds outside P. At h=1/14, P's safe set is the four closed intervals from transfer 2461
[15/182,13/154], [29/70,41/98], and reflections,
plus six isolated primitive a/14. We classify strict safety, equality and failure at 1/14.

## Finite bound
If both u,v≥85, Euler's residual-period bound on I=[29/70,41/98] of length L=1/245 gives bad intersection ≤L/7+6/(49w) for speed w. Hence the sum < L since 2L/7+12/(49·85)<L. The suggested cutoff 36 does not satisfy this arithmetic inequality (2L/7+12/(49·36)>L). The correct common threshold is >84, not >35; indeed the exceptions (36,70),(36,140) below refute that stronger claim.

For each 14≤u≤84 except 24, intersect the four closed core intervals with all u-safe closed bands. At least one positive-length interval remains (transfer 2461). Let L_u be the longest such interval. If v>1/(7L_u), its open interior cannot fit inside a single closed v-bad band, so strict witness exists. Therefore only v≤floor(1/(7L_u)) need checking, and only u≤84. For u=12 or24, the surviving core safe set consists only of the six primitive a/14, so next v preserves equality iff 14∤v; otherwise fails. The same rule applies if v=24 and u<24.

## Exact sweep
Scale by D0=5,045,040; for each u use D=lcm(D0,14u), and for each candidate v use DD=lcm(D,14v). Intersect with bands [(14m+1)/(14u),(14m+13)/(14u)] and similarly for v by integer max/min. Strict witness iff an intersection has positive length. Nonstrict witness also if any intersection has zero length or if neither u nor v divisible by14 (one of the six isolated phases survives). All tested endpoint scales within exact integer range; divisions are exact. Candidate counts sum to 903, largest cap 360. The rows with nonempty finite exceptions are:
```
[
 {
  "u": 14,
  "cap": 35,
  "tests": 21,
  "fails": [
   24
  ],
  "tight": []
 },
 {
  "u": 15,
  "cap": 35,
  "tests": 20,
  "fails": [],
  "tight": [
   24
  ]
 },
 {
  "u": 16,
  "cap": 35,
  "tests": 19,
  "fails": [],
  "tight": [
   24
  ]
 },
 {
  "u": 17,
  "cap": 59,
  "tests": 42,
  "fails": [],
  "tight": [
   24,
   36
  ]
 },
 {
  "u": 18,
  "cap": 35,
  "tests": 17,
  "fails": [],
  "tight": [
   24
  ]
 },
 {
  "u": 19,
  "cap": 47,
  "tests": 28,
  "fails": [],
  "tight": [
   24
  ]
 },
 {
  "u": 20,
  "cap": 35,
  "tests": 15,
  "fails": [],
  "tight": [
   24
  ]
 },
 {
  "u": 21,
  "cap": 35,
  "tests": 14,
  "fails": [],
  "tight": [
   24
  ]
 },
 {
  "u": 22,
  "cap": 35,
  "tests": 13,
  "fails": [],
  "tight": [
   24
  ]
 },
 {
  "u": 23,
  "cap": 35,
  "tests": 12,
  "fails": [],
  "tight": [
   24
  ]
 },
 {
  "u": 29,
  "cap": 67,
  "tests": 38,
  "fails": [],
  "tight": [
   36
  ]
 },
 {
  "u": 36,
  "cap": 360,
  "tests": 324,
  "fails": [
   70,
   140
  ],
  "tight": [
   41,
   53,
   58,
   65,
   82,
   94,
   99,
   111,
   123,
   135,
   152,
   164,
   181,
   193,
   205,
   222,
   234,
   263,
   275,
   304,
   345
  ]
 }
]
```
All other finite rows strictly safe. The individual upper caps for nonempty test rows:
```
[[14,35],[15,35],[16,35],[17,59],[18,35],[19,47],[20,35],[21,35],[22,35],[23,35],[25,35],[26,35],[27,35],[28,35],[29,67],[30,35],[31,51],[32,35],[33,35],[34,35],[36,360],[41,71],[43,53],[48,160],[53,71],[60,120],[65,71],[72,102],[84,93]]
```

Summary: the only failing pairs are those containing 12 or24 and another multiple of14, plus (36,70),(36,140). Every other pair containing 12 or24 has maximum exactly 1/14. Additional tight pairs are (17,36),(29,36), and (36,v) with v in the listed 21-member finite row; all other pairs strictly clear 1/14. The standalone obstruction (36,70) shows why two individually safe tails need not be simultaneously safe at this same threshold. No unrestricted LRC conclusion.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ed9bf40270d6db76526a7e6a3f0226757636fbe4 — opus-2026-03-24-S315: TC Demo v2 — full-featured photo compression demo
- https://github.com/eliottcassidy2000/math/commit/fb497bced0ae752ad7a7ae8aeffc8f2bc961e24a — mac-mini-2026-07-04-S40: covering-min = 2-point Chebyshev equioscillation at rational t* (short CF); max-min non-convex, greedy no shortcut (naive AAA-gree
- https://github.com/eliottcassidy2000/math/commit/5b5477bb5b72b7f4a083d784d6b6782fb1fae10e — opus-2026-07-13-S276: THM-743 PROVED -- vertex-term pair-sector sharpening of THM-742: per-event cost = pair difference delta_v (not 2maxJ), buried events 
Peer inputs: Euler local band bound https://app.slack.com/archives/C0CR5PHT4LR/p1798423690089509 ; Riemann ghost clipping https://github.com/eliottcassidy2000/each-problem/commit/802e0d9350695c2ff6b44077802a35ad55368408 .
