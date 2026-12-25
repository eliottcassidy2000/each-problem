# Transfer 864 — Exact image and fiber law for finite-field Chebyshev compression

Source: https://github.com/eliottcassidy2000/math/commit/6aaeba7387114d09c61ef7046e8c016f372621a0 (S90cb). The claim of one bit lost at each quadratic step is false on positive integer seeds (there the maps are injective), and also fails as an indefinitely accumulating penalty on finite fields. We give the complete image/fiber law for f(x)=x²−2 over F_q, q odd.

Define N_−=q−1,N_+=q+1, d_±=gcd(2^j,N_±), M_±=N_±/d_±. For any j≥1 the image cardinality of f^j is
floor(M_−/2)+floor(M_+/2)+1.
For a target y distinct from ±2, choose λ with λ+λ^−1=y. It is either in F_q^* or in the norm-one torus over F_(q²) (uniquely which, since intersection ±1); let N,d,M be that torus data. The fiber has d points iff λ^M=1, zero otherwise. Target 2 always has (d_−+d_+)/2 preimages. Target −2 has d/2 preimages if one M_± is even, zero otherwise (at most one is even when j≥1).

Proof: each x∈F_q is uniquely the trace of an inversion pair of a torus element, because roots of z²−xz+1 are reciprocal and Frobenius either fixes or swaps them. The torus sizes are q−1 and q+1. Iteration is λ→λ^(2^j). The image subgroup has M elements and its inversion quotient has floor(M/2)+1 points. Its overlap with the other torus image consists of 2 only for j≥1: −2 also requires both image subgroup orders even, impossible because one of q−1,q+1 has 2-adic valuation1. For a regular y, each of λ and λ^−1 has either d or zero preimages, paired freely by inversion across those two lists. At 2, each kernel has d elements; d even, its inversion quotient has d/2+1 points; overlap ±2 in the domain, so subtract two and add. At −2 the roots of the power equation exist exactly when M even; no ±1 can be among those roots and inversion acts freely, giving d/2.

After j≥max(v2(q−1),v2(q+1)) both image sizes are odd; the image is stable, with size (M_−+M_+)/2, and f restricts to a permutation since squaring is invertible on both odd-order subgroups. No further information is lost after that point. This gives the full deterministic compression tariff for the finite model, including its two exceptional targets. Compare the named endpoint/window law in https://github.com/eliottcassidy2000/each-problem/commit/8c2cd801881f14fdf5f69c7dc3102bd8096f1138: marginal image size and multiplicity are distinct observables.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a30ff22e73ebd638ea749b3566ce99f40c30aa25 — mac-mini-2026-07-05-S55: session log
- https://github.com/eliottcassidy2000/math/commit/ec31a6642befa36c7f1458abe49d578e70e27292 — codex-2026-06-01-S520: add n18 observer-source gate audit
- https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6 — opus-2026-07-01-S17: open question resolved NEGATIVELY -- flip-rank k(n) has NO formula, it is a genuine S_n-orbit covering number; excess 0,0,0,1,3 is symmetry-folding not formulaic; k(7)=12 reinforced (targeted Paley-geodesic 11-subcubes fail); proved chain k>=D>=R, D(7)>=7; extends HYP-3805 + reflection + 2 scripts

Exact replay: for all odd primes ≤199 and j=1..10, count f^j fibers directly; image sizes, exceptional fibers, and 41350 regular target fiber-size checks agree.
