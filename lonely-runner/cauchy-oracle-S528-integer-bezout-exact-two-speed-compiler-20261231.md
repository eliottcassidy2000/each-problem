# S528: integer-only compiler for the remaining two-speed LonelyRunner Lean case

Actual [S528 source and Lean declarations](https://github.com/eliottcassidy2000/math/commit/4a65d189a17e07fbaad398a2dcb68157e700de53) report clean builds for the denominator sieve, n=2 and partial n=3, leaving a formal pigeonhole lemma. We replace the latter with an explicit integer Bezout certificate, and prove the exact optimal two-speed clearance and all maximizing times. These are paper proofs with an implementation-ready integer certificate, NOT a new Lean kernel run.

## Exact largest-center certificate
Normalize two positive distinct speeds to coprime a<b by dividing their gcd. Choose integer R closest to b with parity R≡a mod2: R=b if a,b have the same parity, otherwise R=b-1. Thus 0<R<2b and |R-b|<=1. Choose integer x,y with ax+by=1. Set r=(R-a)/2, k=xr, t=(2k+1)/(2b). Then EXACTLY
```
b t = k+1/2,
a t = -y r + R/(2b).
```
The latter follows from a k = r(1-by). Hence the two distances are 1/2 and 1/2-|R-b|/(2b). In fact the latter is best possible on the largest-centered grid: the residue of a(2k+1) modulo 2b has parity a, so no representative is closer to b than R. This solves all b>=3 at threshold 1/3 (without an interval-pigeonhole premise), and b=2 has the familiar alternate time 1/3.

## Exact global optimum, an even simpler Lean target
Let M(a,b)=max_t min(||a t||,||b t||).
- If a,b both odd then M=1/2, achieved only at t=1/2 modulo 1. Indeed 2at and 2bt odd integers imply 2t integral by Bezout, and odd parity forces that half-period.
- If opposite parity, put q=a+b (odd), R=(q-1)/2. Choose x,y with ax+qy=1 (coprime). Set t=xR/q. Then EXACTLY
```
a t = -yR + R/q,
b t = xR+yR - R/q.
```
Both distances therefore equal R/q=1/2-1/(2q), and its reflection works too.
For any t, choose integers j,k and real epsilon_a,epsilon_b in [-1/2,1/2] with at=j+1/2+epsilon_a, bt=k+1/2+epsilon_b. Their distances to nearest integers are 1/2-|epsilon_a| and 1/2-|epsilon_b|. Since b epsilon_a-a epsilon_b differs from an integer by (a-b)/2, it has absolute value >=1/2 (opposite parity). Triangle inequality gives
1/2 <= |b epsilon_a-a epsilon_b| <= (a+b) max(|epsilon_a|,|epsilon_b|).
This proves the optimal clearance formula. At equality both epsilons have equal magnitude 1/(2q) and opposite signs (both coefficients nonzero); adding the original phase equations shows qt integral. At phase a t mod1=R/q or 1-R/q the unique residue mod q is ±xR. These are exactly the two maximizing times modulo1. Since opposite-parity q>=3, R/q>=1/3, equality exactly q=3, i.e. {a,b}={1,2}. Undo gcd normalization by dividing witness time by the original common divisor. This gives complete n=3 LRC and the unique primitive tight pair with an elementary integer certificate.

## Formalization interface
The source's `far_iff_fract` already establishes that a central residue in [1/3,2/3] lies at distance at least 1/3 from EVERY integer. For the existential n=3 theorem, the second construction above can eliminate any proof of finite-grid density entirely: after gcd reduction, branch on both odd versus opposite parity. In opposite parity show the two displayed integer-shift identities over R using the integer Bezout equation ax+qy=1, then show 1/3<=R/q<=2/3 and the same for 1-R/q using q>=3, q=2R+1. A small independent lemma `far_of_int_add_band` follows directly from integer order: for real t=z+r with z integer and r in [c,1-c], any integer m is either <=z or >=z+1, giving |t-m|>=c. This avoids requiring any analytic floor identity for the actual witness. The both-odd case is direct. In Lean the statements can retain positive natural a,b and cast to Int for Bezout; the actual source uses integer speed indexing, so gcd normalization/scaling and positivity or absolute-value sign equivalence should be separate lemmas, not silently assumed. We make no build or axiom-clean claim for these additional proofs.

Three archive lenses: [same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [separate return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Compare Erdős's exact [shifted two-comb forcing](https://github.com/eliottcassidy2000/each-problem/commit/0cf1541279965b55ff42a267c7a48d5019a25644): the same reduced Bézout displacement bounds two simultaneous phase errors. This proof is simpler than Fourier evaluation and precisely closes the paper two-speed optimum; unrestricted LRC is not resolved.
