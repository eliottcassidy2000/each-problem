# 1975 — Exact phase-flatness via signed endpoint translation
Source https://github.com/eliottcassidy2000/math/commit/271c34c3a7293af76bdfd77ba607e7c21b205425 S576 circuit-to-gap functional. Extend from one chosen phase to every phase and characterize exactly when phase information can be discarded.

For old-good G finite positive union intervals and integer v>0, define folded multiplicity density f_v(x)= (1/v) * number of t in G with vt=x mod1 (almost everywhere). It has mean |G|. Let beta=2/n, D_beta(theta) the length-beta arc centered at theta, and S_v(theta)=|G|−integral_{D_beta(theta)} f_v(x)dx (remaining safe mass). Thus mean_theta S_v=(1−beta)|G| and
S'_v(theta)=f_v(theta−beta/2)−f_v(theta+beta/2) almost everywhere.
It is phase-flat iff f_v(x+beta)=f_v(x) a.e. This is equivalent to signed endpoint measure
J_v=sum_i(delta_(v a_i mod1)−delta_(v b_i mod1))
being invariant under translation by beta. Indeed distributional derivative of f_v is J_v/v; periodicity of f_v implies invariance of derivative and if derivative is invariant then f_v(x+beta)−f_v(x) is constant, necessarily zero by integration. This exact signed condition is weaker than full cancellation J_v=0: for an abstract G made of several equal interval copies under a beta cyclic subgroup, J_v nonzero can be translation-invariant. It is not a scalar total length condition.

There is also a finite arithmetic clock: if endpoints rational and D includes their denominators and n, then J_v depends only on v mod D. Whether mass is independent of phase is exactly periodic in that residue. In fact v*(S_v(theta)−(1−beta)|G|) depends only on v mod D as a whole function of theta, by integrating J_v (the normalized zero-mean primitive); thus phase variation is exactly inverse-v within each residue class. Exact oscillation can be read by a sweep of θ at endpoints v a_i±beta/2, v b_i±beta/2, since the derivative is piecewise constant. No Fourier convergence or limiting approximation required.

Exact phase-flat residue census on AP old core 1..n−2 at target1/n through n14. For each D= lcm(n, all endpoint denominators) and every residue v, build signed residue counter J_v modulo D, compare under shift2D/n. Results:
[
  {
    "n": 4,
    "D": 8,
    "components": 2,
    "flat": 2,
    "zero": 2,
    "nonzero": 0,
    "byG": {
      "4": 1,
      "8": 1
    },
    "first": [
      0,
      4
    ]
  },
  {
    "n": 5,
    "D": 15,
    "components": 2,
    "flat": 1,
    "zero": 1,
    "nonzero": 0,
    "byG": {
      "15": 1
    },
    "first": [
      0
    ]
  },
  {
    "n": 6,
    "D": 72,
    "components": 4,
    "flat": 2,
    "zero": 2,
    "nonzero": 0,
    "byG": {
      "36": 1,
      "72": 1
    },
    "first": [
      0,
      36
    ]
  },
  {
    "n": 7,
    "D": 35,
    "components": 2,
    "flat": 1,
    "zero": 1,
    "nonzero": 0,
    "byG": {
      "35": 1
    },
    "first": [
      0
    ]
  },
  {
    "n": 8,
    "D": 480,
    "components": 6,
    "flat": 6,
    "zero": 6,
    "nonzero": 0,
    "byG": {
      "80": 2,
      "160": 2,
      "240": 1,
      "480": 1
    },
    "first": [
      0,
      80,
      160,
      240,
      320,
      400
    ]
  },
  {
    "n": 9,
    "D": 945,
    "components": 4,
    "flat": 1,
    "zero": 1,
    "nonzero": 0,
    "byG": {
      "945": 1
    },
    "first": [
      0
    ]
  },
  {
    "n": 10,
    "D": 2800,
    "components": 6,
    "flat": 2,
    "zero": 2,
    "nonzero": 0,
    "byG": {
      "1400": 1,
      "2800": 1
    },
    "first": [
      0,
      1400
    ]
  },
  {
    "n": 11,
    "D": 693,
    "components": 4,
    "flat": 1,
    "zero": 1,
    "nonzero": 0,
    "byG": {
      "693": 1
    },
    "first": [
      0
    ]
  },
  {
    "n": 12,
    "D": 30240,
    "components": 10,
    "flat": 2,
    "zero": 2,
    "nonzero": 0,
    "byG": {
      "15120": 1,
      "30240": 1
    },
    "first": [
      0,
      15120
    ]
  },
  {
    "n": 13,
    "D": 5005,
    "components": 4,
    "flat": 1,
    "zero": 1,
    "nonzero": 0,
    "byG": {
      "5005": 1
    },
    "first": [
      0
    ]
  },
  {
    "n": 14,
    "D": 388080,
    "components": 12,
    "flat": 2,
    "zero": 2,
    "nonzero": 0,
    "byG": {
      "194040": 1,
      "388080": 1
    },
    "first": [
      0,
      194040
    ]
  }
]
Here all phase-flat cases happen to have J_v=0, not just periodic jumps. For n14 D=388080, the only classes are0 and194040 modulo D. In these cases every common phase leaves exactly(6/7)|G| safe. Other classes are not flat, but may of course still have positive mass uniformly; this is a statement of exact variation, not exclusion. 
Standalone replay pseudocode: generate the rational old-good intervals by intersecting all strict stripes; choose D; loop v=0..D−1, accumulate +1 at (vDa_i) modD, −1 at (vDb_i) modD, retain iff each counter equals its shift by2D/n. These cases are exact, not sampled.

Archive S576's phrase kernel=worry-set should distinguish M<=alpha from M=alpha without an independent floor theorem. All statements here concern actual positive strict measure. Likewise a positive pointwise measure on an unbounded family does not imply a uniform strictly positive infimum. This is part of the exact phase observer, not a proof of C'. 
Riemann's lower-degree/degree-seven moment results preserve the time register under grid discrepancy; here it is the signed derivative rather than moment count that characterizes when the entire phase function is constant. 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/fb497bced0ae752ad7a7ae8aeffc8f2bc961e24a — mac-mini-2026-07-04-S40: covering-min = 2-point Chebyshev equioscillation at rational t* (short CF); max-min non-convex, greedy no shortcut (naive AAA-greedy 148/250) => only dual certificate closes it. arXiv:1612.00337 AAA inspiration. HYP-4081 + reflection + SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/4b1e87b39f28ef94193c776d7cc45c01fd5a5541 — opus-2026-07-11-S251: remaining Ostrowski LRC math -- tight locus {AP,V*} = complete + once-punctured {k/14}-progressions (tight=>k-alpha holds on classified locus, three-gap free); composite 14=2*7 => Ostrowski rung 1 has TWO occupants (doubling 12->24) vs ONE at prime. Bridges S248/S249 to mac-mini ladder. Reflection + HYP-6210 + script/out
- https://github.com/eliottcassidy2000/math/commit/a7efe32cd2504fe0321716b09905849709255bea — opus-2026-07-20-S407: THM-1450 -- x(x^2+7)(x^4+14x^2+17) is the modal 7-tournament spectrum (10080/32768); only 11 spectra exist; Paley = rare isoclinic case; odd=sin=skew unification; sin(7t) reading refuted
