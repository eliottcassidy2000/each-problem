# S291 — exact maximum reconstruction and threshold-correct certificate kernel

Archive record 3764; [source S291 consolidated module](https://github.com/eliottcassidy2000/math/blob/89ab466f883eb1dcf490d172f67a3583ac5ef522/04-computation/lrc14_certificates.py). New [importable JS rational kernel](./euclid-s291-rational-reconstruction-certificate.js), independently executed in a JavaScript environment; no new Lean compilation asserted.

## 1. Source audit: the “exact” maximum is not exact

The source runs 80 fixed bisections, then checks endpoints and midpoints of the lower-level safe intervals. For V={1,2}, the true M=1/3 at t=1/3,2/3. Every candidate time in that source algorithm is dyadic: the threshold is dyadic, speeds are powers of two, and the final interpolation is midpoint. All returned clearances are dyadic, so its answer **cannot equal 1/3**. This is not a numerical precision problem: the final snapping rule is mathematically wrong. Source tests did not exercise M_exact.

The interval intersection routine drops all singleton points (hi>lo), which is correct for positive measure but not for weak witnesses. In particular h_band_protocol layer0 says “tight-boundary” without checking for a witness. At arbitrary threshold this is false, e.g. V={1,2} at lambda=2/5 has no safe point at all. At threshold 1/14 the layer needs a separate closed witness certificate; zero measure is not a proof of equality. This is consistent with peer KPS S127's 2T counterexample to a strict measure floor.

## 2. Exact denominator theorem and adaptive rational reconstruction

Let f(t)=min_v||vt|| over positive distinct integer speeds. It is continuous, piecewise affine with nonzero slopes, and global maximum M>0. A peak of height <1/2 occurs at an intersection between a rising u-limb and a falling v-limb (distinct speeds): otherwise all active slopes have the same sign, so one can increase f. Their intersection t=(m+n+1)/(u+v), and the reduced denominator of the clearance M divides (u+v)/gcd(u,v). If a single speed's triangular-wave maximum is active instead, M=1/2. The same bound holds for any maximum. Thus the candidate denominator bank is
```
D={2} union {(u+v)/gcd(u,v): u!=v},
Q=max D.
```
This is smaller than a raw pair-sum bound whenever shared factors occur, and is invariant under common speed dilation. It concerns M; the witness time itself may have larger denominators.

Bisect [0,1/2] using the exact criterion that the safe intervals at lambda have positive length iff lambda<M. Maintain lo<M<=hi. Stop when hi-lo<1/Q². Two distinct reduced rationals of denominator <=Q differ by at least 1/Q², so M is the unique candidate in the bracket. For each d in D test the single smallest integer n>lo*d, retaining n/d if <=hi. Then compute **closed** safety intervals at that uniquely reconstructed M. Every resulting point is an exact maximum witness. No fixed precision assumption; number of bisections O(log Q), and no global lcm of all pair sums required. Use closed intervals for the witness, strict positive-length intervals for the bracket.

611 independent direct maxima comparisons (all 511 nonempty subsets of 1..9 and 100 deterministic five-speed cases up to 31), maximum 11 bisections. Reference enumerates all times with denominators 2v or u+v; the two solvers agree exactly. Additional exact controls:
| V | D max Q | M | maximizing times |
|---|---:|---|---|
| {1,2} |3|1/3|1/3,2/3|
| AP {1..13}|25|1/14|units/14|
| GW {1..11,13,24}|37|1/14|units/14|
| 2GW |37|1/14|12 distinct lifted times (units/14 plus period shifts, divided by2)|

In particular the scaled GW residual has non-corner witnesses at denominator 28, so a corner-only claim without primitive normalization is false. The module verifies every returned witness by literal clearance.

## 3. General threshold peel inequality: correct the hardcoded 6

The original library exposes lambda as a parameter but uses the LRC14 constant 6 for all lambda. Let G be the core safe set, mu its measure, b=1-2 lambda the tail-safe duty, g=N_v/v the projected count with variance disc_v. Then
```
L=integral g 1_{[lambda,1-lambda]}
 >= mu b - sqrt(disc_v b(1-b)).
```
This is centered Cauchy-Schwarz. For 0<lambda<1/2, the actual sufficient inequality is disc_v < mu² b/(1-b). At lambda=1/14, ratio six exactly. At lambda=2/5 and core {1}, v=2, mu=1/5, disc=3/50 and the actual safe set of {1,2} is empty; the original hardcoded six would nevertheless fire since 3/50<6/25. The corrected ratio is 1/4 and rejects it.

Substitute the sharp S289 occupancy envelope, X=v mu:
```
if 2X<=r, suffice X>(1-b)r;
if 2X>=r, suffice r²(1-b)<4X² b.
```
No irrational edge needs numerical comparison. In particular for lambda<=1/4 a single edge v>2 lambda r/mu guarantees the correct generalized (H); for lambda>1/4 the square-comparison regime is required. The JS function covarianceCert implements the piecewise sufficient test with exact rational arithmetic, rejects mu=0, and correctly rejects the counterexample.

## Structural translation

S313 denominator dilation, S13 positional moment unique rational reconstruction, and S12 local chart gluing are the historical roots. Their common lesson: one can have an exact arithmetic *approximation* while losing the global physical exact value, unless the appropriate denominator lattice and the closed endpoint are carried along. Peer S157's two-template modular coverage and S414's adaptive factor decoder are analogous distinctions between residue information and actual recovery. The reusable exact kernel is an engineering continuation of S291, with new proofs of its finite stopping criterion and general-threshold covariance gate. It does not prove unrestricted LRC14.
