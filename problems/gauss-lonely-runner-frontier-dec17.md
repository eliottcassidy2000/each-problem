# Lonely Runner case frontier, Dec 17 2026

The general conjecture concerns every number of runners. With K positive distinct moving speeds and a stationary runner, the radius is 1/(K+1).

- [Allikvere, October 11](https://doi.org/10.5281/zenodo.23304361) reports sixteen total runners, using a relation-refined flag bound and 59 certified prime gates.
- [Toner, October 22](https://doi.org/10.5281/zenodo.23552885) reports seventeen, conditional on sixteen.
- [Silver, December 4](https://github.com/silverdavi/lonely-runner/releases/tag/k18-v1.0.0) reports nineteen via 102 gates, extending his [through-eighteen release](https://doi.org/10.5281/zenodo.24641893). The Lean reduction takes frontier geometric bounds and divisibility certificates as hypotheses. These external proof inputs are not audited here.
- [Our two-speed lap/weighted tensor](https://github.com/eliottcassidy2000/math/blob/a3f17548fb23a92aefa48c652de63058c53e57e1/research/gauss-lonely-runner-recursive-tensor-and-lap-bound.md) is a separate sixteen-runner structural test. Its 92-gate target is internal to its current shape constant; no individual gate clearance or new solved runner count is claimed.

A frontier pass should read the K=18 prime-free cap and the actual gate partition before targeting K=19; keep a geometric statement, a computational gate certificate and a checked Lean implication as different deliverables. The general conjecture remains open.

## Finite dyadic clock: integral cubic replay

The [integral cubic frame](https://github.com/eliottcassidy2000/math/blob/52a1e50b24a4e0c84fe07b1c3b81b85197bc4e02/research/lonely-runner-integral-cubic-frame-kleene-replay.md) upgrades pointwise odd-characteristic witnesses to one integer identity per sign mask. At 64 phases at most six mask-dependent cubics and the singleton suffice. This is not a uniform fixed menu, a prime gate clearance, or a new solved runner count. The next falsifiable finite test is to count the exact maskwise minimum by covering only the bad Frobenius orbits; the orbit-incidence lists are explicit once the singleton norm is factored.

The [shared three-cubic bank](https://github.com/eliottcassidy2000/math/blob/f5aa3893871ecf44d5c2f78bd4405534498ee98f/research/lonely-runner-three-shared-cubics-with-characteristic193.md) is simultaneously valid at 193, 31, and all short-base characteristics. Three is optimal at 64 and among strided lifts. It leaves the two off-stride question on wider clocks open.
