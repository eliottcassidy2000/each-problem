# Sharp low-Fourier stability for circular interval strips

Extend the [exact two-strip decoder](https://github.com/eliottcassidy2000/each-problem/commit/7e4fa6434e6ccccc46f013e374630fb24fb48649). Let A,B be unions of at most m circular intervals on the unit circle (Lebesgue mass one), and ε=max_(0≤k≤m)|hat(1_A−1_B)(k)|. Then
```
|A Δ B| ≤ C_m ε^(1/(2m)).
```
The exponent is sharp without spacing assumptions. This compares honest strips and does not assume an algorithm has already located the components.

## Upper bound

Write δ=|A Δ B| and f=1_A−1_B. There are at most 2m monochromatic nonzero pieces in cyclic order: each uses two endpoint incidences, and a direct transition from + to − or from − to + uses two simultaneous incidences. There are at most 4m incidences. Ignore zero gaps and merge successive equal signs in the cyclic list. The number L of sign switches is even and ≤2m. If L=0 use the constant signed polynomial.

Otherwise place one point z_j in each sign-changing gap (a common endpoint is permitted). Then P(x)=±∏ sin π(x−z_j) has the sign of f on its support. It is a periodic trigonometric polynomial of degree L/2, with Fourier coefficient l¹ norm ≤1, so ε ≥ ∫_(A Δ B)|P|. Removing arcs of radius δ/(4L) about the roots leaves at least δ/2 of the mismatch set. Each remaining sine is at least δ/(2L) there.

For L≤2m−2 this already gives ε≥c_m δ^(2m). If L=2m, all nonzero pieces alternate, so every zero gap lies between opposite signs and is eligible for a separator. When δ≤1/2 the largest such gap has length ≥1/(2L). Choose its midpoint as one separator. That factor is at least 1/(2L) on the entire mismatch set, so only L−1 factors pay a power of δ. Again ε≥c_m δ^(2m). For δ≥1/2 the basic all-factor estimate gives the same conclusion with a weaker constant.

## Sharpness

On [−1,1] let f_0(x)=sgn(U_(2m−1)(x)), with U the Chebyshev polynomial of the second kind. Its positive and negative sets each have m intervals. Under x=cos θ the sign equals sgn(sin(2mθ)) on (0,π). It is orthogonal to all polynomials of degree ≤2m−2 with respect to dx: after substitution x^j dx tests cos^j θ sin θ, a linear combination of sine modes of index at most j+1; the signed sine wave has no such Fourier modes (odd periodic extension and period 2π/(2m)). Place a rescaled copy in a small circle arc of length 2h. The symmetric difference is 2h, while Taylor expansion at the center gives every Fourier difference at fixed |k|≤m of size O_m(h^(2m)). Thus no strictly larger exponent can hold uniformly.

If both compared configurations have m components with lengths and intervening gaps bounded below by ρ, a mismatch <ρ/2 pairs the components and bounds each matched endpoint displacement by the mismatch. For two shallow heights separated by Δ, the inferred inward endpoint velocities then have error at most the sum of the two endpoint errors divided by Δ. This last statement is conditional on an actual separation margin; it does not give a uniform slope estimate for colliding peaks.

Archive lenses: [Chebyshev alternation in covering-min](https://github.com/eliottcassidy2000/math/commit/d9d355f84ba46ed041d94dbb0f580626497075dc) motivates a sharp cancellation example; [signed simple-adjacency moments](https://github.com/eliottcassidy2000/math/commit/0be878844bdc8274dda517c29abb176b4e6c091c) show why the signed defect, not raw mass, controls weak observations; [Gilbreath four-site jet support](https://github.com/eliottcassidy2000/math/commit/078adff83649952d1cb6e08bb5a3431b1c474e5e) is a discrete analogue of saving a moment by keeping literal boundary incidences.
