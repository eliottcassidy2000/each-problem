# Transfer 1353 — degree-parity-resolved twin Burnside polynomial

Source https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe. This makes the cut-cycle/twin connection quantitative without treating the residual's prime factors as causal.

Write M=binom(n,2), and z marks the number of odd outdegrees in a tournament. For an all-odd permutation cycle type lambda with k cycles, q pair orbits, f singleton cycles and centralizer size z_lambda, define P_lambda(z) by retaining only coefficients of parity M in product_i(1+z^l_i). Then the unlabelled tournament score-parity polynomial is sum_lambda 2^(q-k+1) P_lambda(z)/z_lambda. Explanation: from any fixed tournament, the differences of fixed arc assignments are g-fixed edge vectors; their boundary changes outdegree parity. Transfer 1352 proves surjectivity onto fixed parity vectors of appropriate total parity and the constant fiber size. An even cycle cannot fix a tournament at all.

The directed marked twin edit polynomial is
sum_(lambda:f>=2) binom(f,2) 2^(q-2k+5) z * P_ext(z)/z_lambda,
where P_ext retains powers of parity M-1 in product over cycles after removing two singletons. Proof: a fixed twin pair must be fixed pointwise (odd permutation order); its external contacts must coincide on each of the k-2 exterior vertex cycles. Thus q-k+2 free bits. Twin outdegrees have opposite parity, contributing exactly one odd vertex. At outside vertices the two contacts cancel modulo two, so exterior parity distribution is that of the g-fixed exterior tournament. Its image rank is k-3, giving 2^(q-2k+5) orientations for each exterior parity vector; equivalently two choices for which twin endpoint is odd times the uniform full parity fiber 2^(q-2k+4). At z=1 this recovers the exact directed twin count. In contrast to the source's comparison of twin mass with the entire cycle space, the *conditional* fraction of fixed orientations that are twins is exactly 2^(3-k) when the two named score-parity bits are opposite, zero otherwise. Other parity classes do not distinguish their orientation counts. This is a precise arithmetic constraint, not independence of the whole tournament.

Exact polynomial replay (ascending powers; R counts marked twin orbits, not distinct loop vertices):
```json
[
 {
  "n": 3,
  "V": [
   "0",
   "1",
   "0",
   "1"
  ],
  "R": [
   "0",
   "2",
   "0",
   "0"
  ]
 },
 {
  "n": 4,
  "V": [
   "1",
   "0",
   "2",
   "0",
   "1"
  ],
  "R": [
   "0",
   "0",
   "4",
   "0",
   "0"
  ]
 },
 {
  "n": 5,
  "V": [
   "2",
   "0",
   "6",
   "0",
   "4",
   "0"
  ],
  "R": [
   "0",
   "0",
   "8",
   "0",
   "4",
   "0"
  ]
 },
 {
  "n": 6,
  "V": [
   "0",
   "12",
   "0",
   "32",
   "0",
   "12",
   "0"
  ],
  "R": [
   "0",
   "8",
   "0",
   "32",
   "0",
   "8",
   "0"
  ]
 },
 {
  "n": 7,
  "V": [
   "0",
   "56",
   "0",
   "240",
   "0",
   "148",
   "0",
   "12"
  ],
  "R": [
   "0",
   "24",
   "0",
   "176",
   "0",
   "96",
   "0",
   "0"
  ]
 },
 {
  "n": 8,
  "V": [
   "64",
   "0",
   "1520",
   "0",
   "3712",
   "0",
   "1520",
   "0",
   "64"
  ],
  "R": [
   "0",
   "0",
   "592",
   "0",
   "1856",
   "0",
   "592",
   "0",
   "0"
  ]
 },
 {
  "n": 9,
  "V": [
   "792",
   "0",
   "27128",
   "0",
   "93904",
   "0",
   "62832",
   "0",
   "6880",
   "0"
  ],
  "R": [
   "0",
   "0",
   "6080",
   "0",
   "29440",
   "0",
   "17824",
   "0",
   "912",
   "0"
  ]
 }
]
```
Enumerate odd partitions, q=sum floor(l_i/2)+sum_{i<j}gcd(l_i,l_j), multiply by n!/z_lambda, expand products and discard wrong parity. Divide coefficients by n! at end. This also separates the residual's physical content: D-twin-2E = non-twin directed loop multiplicity + 2 times nonloop parallel excess. It is not the rank of a single cut-cycle matrix.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d1543d0b6c759c7e2b97e210e8e5e7d5e89e3ee0 — kps-2026-06-22-S36b: FIX stale THREAD-2 outputs (consec floor 44058/55693->67053/84241=0.796=14.1x m_P; good_true gap-sort bug, validated vs grid); confirms S36 HYP-2867 complement-even + refutes universal freq grading. Same-prompt collision w/ faaad948d (deferred, no dup)
- https://github.com/eliottcassidy2000/math/commit/776a4afbd15d1646d6ad6b0a4a9b769d481089f3 — klein-2026-07-20-S365: THM-1660 -- charge-0 radial layer CLOSED by exact Groebner for deg beta <= 3 at fixed alpha=r (sign-indefinite case, ideal = <1>); over R trivial at m=2 via exponential-Hankel PD (opus THM-1535 at second moment); Newton polygon of lambda_pm = beta +- 2 sqrt(alpha) gives branch exponent e = max(B,(A+1)/2) = boxeph's kappa and the Case I/II split
- https://github.com/eliottcassidy2000/math/commit/487189c9622e0e5cc777f6b24c746749f80d75f8 — klein-2026-07-01-S69: HYP-3801 -- VERBLUNSKY/OPUC encoding of the lonely measure (recursive circle metaphor). alpha_0 -> -cos(2pi t*) as r->M_C (S66 two-atom law = the limit); |alpha_1|=1 termination = 2 atoms at {t*,1-t*} (Phi6 points); a.c.->atomic transition (max|alpha|->1, E->0). Loop-map DICTIONARY: arithmetic Z(x)S^1 (rotation/speed M_k/antipode/affine/phase-residue) + geometric PSU(1,1) (Blaschke/Schur/Szego), bridged by rotations + degree-k. 3-WAY EXTREMAL EQUIVALENCE: Toeplitz rank-2 = Verblunsky |alpha_1|=1 = 2 atoms at Phi6 (Curto-Fialkow + Verblunsky-Geronimus). Dynamical: runners=M_v, far-element=mixing. Next step: OPEN-Q-108 = deepest-OPUC-termination extremal problem. +reflection +script
The complementary-even grade, signed radial elimination and terminating circle register motivate separating actual allowed score-parity vectors from mere counts. Hadamard's all-order SC exclusion of 19 and 55 is another marked symmetry constraint; no unrestricted Chan–Pak consequence follows here.
