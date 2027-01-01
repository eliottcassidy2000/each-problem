# The atomic detector modulus: exact bridge from Newtonian survival to Collatz and cubic witness height

2027-01-01. Source: OpenAI math release of Dec 31, family 391, Paper IV, actual LaTeX lines 118–229 (Theorem 1.1 and Corollary 1.2) and Paper V README (Theorem 13.1). The preprints claim a universal halting law for six-body Newtonian survival and an equivalence between detector-size selection and halting. This note proves a discrete analogue independently, with no reliance on the gravitational construction.

## 1. Exact detector theorem

Let R(i,h) be a primitive recursive monotone Boolean predicate, i>=1, h>=0. Let tau(i)=min{h:R(i,h)} (infinity if none), and D={i:tau(i)<infinity}. Think of h as stopping time or rational point height. Put
    a(h)=sum_{i>=1} 3*4^(-i) R(i,h),
    a(infty)=sum_{i in D} 3*4^(-i).
All weights sum to 1. Truncation above m costs at most 4^(-m), uniformly in h. The finite detector a_m(h) uses i<=m only.

For each m define B(m)=max({tau(i):i<=m, i in D} union {0}). Then the following **exact** cutoff equivalence holds:
    a(infty)-a(h) < 2*4^(-m) iff h>=B(m).
If some successful i<=m is missing, its weight is >=3*4^(-m), too large. If all such i have been found, the remaining tail is <=4^(-m). There is a factor-three gap between the largest possible tail beyond m and the smallest missing atom within m. No cancellation is possible.

The same equivalence holds for the finite detector a_m(h). In particular B(m) is the pointwise minimal integer modulus at this prescribed accuracy, not merely comparable to it.

## 2. Three computational levels

(a) A computable modulus exists iff D is decidable. A modulus lets us test R(i,B(i)) for membership; conversely decide D on the first m inputs, run the known positive searches until they halt, and take the maximum. Equivalently a(infty) is a computable real. For the nontrivial direction, approximate the real and the increasing computable approximants a(h) with precision substantially smaller than 4^(-m); search until the certified difference is below 2*4^(-m). Existence follows by monotone convergence.

(b) A primitive recursive modulus exists iff successful instances have a primitive recursive bound on tau(i). Indeed, one direction uses h=B(i); the converse takes a bounded maximum of the assumed PR bound over 1<=i<=m. Hence a PR modulus implies a PR decision algorithm, but the reverse is FALSE.

(c) Strictness example: take R(i,h) to say that a fixed machine computing the diagonal Ackermann function A(i,i) has halted within h steps on input i, and has written its unary output. Bounded machine simulation is PR. D=N is trivially PR decidable, a(infty)=1, but its successful witness times exceed every PR bound because writing the output requires at least A(i,i) steps. Thus even exact knowledge that terminal mass is one does not yield a PR convergence modulus.

For a universal halting domain encoded by positive integers the first equivalence rules out every computable modulus. The result is robust under arbitrary computable full-support probability weights with effectively summable tails at the computable level (use the minimum of the first m weights in place of 3*4^(-m)); the base-four choice gives the exact gap and PR-friendly arithmetic.

## 3. Collatz

Let R(i,h) be 'the positive integer i reaches 1 in at most h shortcut Collatz steps'. The shortcut iteration and bounded test are PR. Then a(infty)=1 iff Collatz holds for every positive integer. This is strictly stronger than ordinary natural-density convergence, which can miss even a single positive input. Assuming Collatz, a computable modulus follows by search, but a PR modulus is exactly a PR uniform stopping-time bound, an additional claim.

The same transfer applies on the marked 2000-progression inverse channels, conditional on the prior injection actually carrying the marked successful/failing status in both directions. An averaged mass contraction without marked lower weights cannot certify this detector modulus. In particular the Principia summable future-case budget alone does not bound B(m).

Tensor amplification: if independent copies of this same atomic experiment are used, the all-success mass of k copies equals a(infty)^k. A single fixed lower bound 1-epsilon>0 on all these tensor powers (even along an unbounded subsequence of k) forces a(infty)=1 and hence Collatz. At finite k, a(infty)>= (1-epsilon)^(1/k), so a failure among the first m is impossible whenever (1-3*4^(-m))^k < 1-epsilon. This is an exact conditional certificate; independence of actual coupled Collatz branches is NOT implied by tensorizing the abstract experiment. The previously investigated Cassidy epsilon ~0.00306086045 can play this role as any fixed positive tolerance <1, without assigning it unproved arithmetic properties.

## 4. Cubic solubility

Encode rational cubic inputs by positive integers, using a PR syntax test. Let R(i,h) assert the existence of a rational solution with all numerators and positive denominators <=h in absolute value, using the same affine or projective nonzero convention as the input. This is a PR finite bank, even for varying arity, since the tuple count is bounded by a PR function of i,h. The theorem shows:
- a computable mass modulus is equivalent to a computable YES/NO solver;
- a PR mass modulus is equivalent to a PR height bound on all soluble inputs, hence to a PR witness-producing solver (bounded enumeration);
- a PR YES/NO solver alone does not establish the PR height statement, as the abstract Ackermann example demonstrates.

Consequently the conditional cubic decision program based on strong BSD and Glazer's solubility theorems, even if accepted, supplies a computable detector modulus for that arithmetic domain, not automatically a PR witness-height modulus. The distinction is exactly the unresolved input-dependent plane-section height frontier previously identified in the CRT diagonalization note.

## 5. Integration map for the four December 31 result families

- 391 Newtonian explosions: read the actual Paper IV theorem and decoder (double-exponential bands selected by v2(j)); Paper V's detector-selection claim motivates the proven discrete cutoff theorem. A failure of an effective tail is a rate obstruction, not lack of pointwise convergence.
- 388 Navier–Stokes: Paper IV describes stable successive scale transfers, with singular time/location Hölder-continuous in initial data. The discrete analogue needs a certified uniform per-branch transfer and remaining time budget; a shrinking averaged budget does not suffice. Analogy only.
- 390 vacuum censorship: Paper I reports inequivalent future extensions with matching all-orders tidal data at crossing. The analogous discrete lesson is that every finite initial observation can agree while later successful outcomes differ. A marked stop certificate requires a genuinely uniform modulus. Analogy only.
- 389 arithmetic tensor curve: Paper VII reports GRH and generalized Ramanujan for GL_n; Papers XI–XV/XV.A relate central zero orders, heights and leading values to arithmetic geometry. These stated claims are potential conditional inputs, not verified here. They do not by themselves give a PR rational-witness height budget; the exact bridge above spells out the additional requirement.

References:
https://github.com/openai/math/blob/main/history.md#december-31-2026
https://github.com/openai/math/blob/main/preprints/Universal-computation-and-algorithmic-randomness-in-Newtonian-gravity-December-29-2026/build/main.tex#L118-L229
https://github.com/openai/math/tree/main/preprints/Newtonian-explosions-and-superlinear-escape-in-the-semiclassical-limit-December-29-2026
https://github.com/openai/math/tree/main/preprints/The-arithmetic-tensor-curve-December-30-2026/guide
https://github.com/openai/math/tree/main/preprints/Robust-blowup-in-unforced-3D-Navier-Stokes-IV-Stability-of-a-self-sustaining-cascade-December-28-2026
https://github.com/openai/math/tree/main/preprints/Vacuum-gravitational-collapse-I-Failure-of-weak-and-strong-cosmic-censorship-in-vacuum-December-30-2026

No resolution of native Collatz, cubic rational solubility, or independent validation of the cited preprints is claimed.
