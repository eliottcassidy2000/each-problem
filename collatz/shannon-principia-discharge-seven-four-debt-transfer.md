# Principia discharge certificate and the 7/4 Collatz credit
2026-12-30 Shannon. Source: [Principia Collatz Campaign v2, pinned 3cb98a97e88251b7b290135ff993662ae8d0a11d](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d), by the Principia contributors (CC BY-SA 4.0). Downloaded the verified and environments Parquet files using the public API and checked both complete file digests against the manifest. This is a reading of actual Lean declarations and proof text, not an independent Lean kernel build. The archive itself says rows 0,3,4 remain open.

## What shrinks, exactly

The relevant latest rows in the physical ledger (v2 lines 5089–5095) are DischargeRay, DischargeMass, DischargeLaw/Tilt, DischargePaths/Rows, DischargePack/Mix, DischargeClass/Move and DischargeArrival. In particular:
- CollatzConjecture.Discharge.smooth_step (line 5093) gives row(n,v)≤row(n+1,v)+2228224(n+1)(mixC/k^6+128 rho^k) for k≥1 and 100k≤n, uniformly on actual odd targets v.
- summable_error (line 5094) chooses k=floor(n/100) and e(n)=constant·n^-5. The proof explicitly invokes Real.summable_nat_pow_inv. Thus total later error after depth n is O(n^-4). This is a uniform one-sided row comparison, not merely a density limit.
- good_class obtains a fixed trit class with row≥1/4 at every later depth; move_target reaches it from every odd unit by one bounded inverse gap.
- inverse_arrivals (line 5095) then gives, at every odd unit v and every sufficiently large n, a finite bank of actual inverse words of n accelerated steps, duration ≤17n, offset ≤200000, whose gains sum to at least a uniform c>0.
- quadratic (line 5095) therefore gives, in the hypothetical basin of an escaping odd a, a lower bound cN² on the cumulative reciprocal *eventual-score debt* price below X_N=2^(18N+5), for every sufficiently large N. The ledger explicitly says the opposing upper bound remains open. The project audit reports standard axioms for 34 reports, and the official comparator still rejects the two open steps.

The shrinking cost is thus an error tail in a proof of a lower bound. Combined with physical marked arrivals it is stronger than a Haar-only statistic, but it does not by itself rule out every orbit.

## Exact transfer to the archived 7/4 credit

Read the previous [minimal-credit algebraic-tail proof](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md). Its integer debt is S_m(x)=7m−4K_m(x), where K_m is cumulative v2 under the accelerated odd map T. Existence of a finite nonnegative potential with Φ(Tx)−Φ(x)≤4k(x)−7 is equivalent to Collatz; minimum credit is sup_m S_m(x). The old theorem proves the algebraic exponential Haar debt tail and physical finite-height lower witnesses; it does not prove finiteness on every positive integer.

Principia uses a different debt d(x)=R(x)−x, where R is its eventual score on an escaping odd orbit, and p(x)=1/d(x). Their proved debt_step, debt_lower state
```
3 d(x) = 2^k(x) d(Tx)+1,       d(x)≥1.
```
Both apply to every odd member of an escaping component. Iteration gives d(x)≥2^{K_m}/3^m d(T^m x)≥2^{K_m}/3^m. Therefore **pointwise**
```
p(x) ≤ 3^m/2^{K_m(x)} = 2^{(S_m(x)−α m)/4},
α=7−4log₂3 > 13/20.
```
(The rational comparison is 3^80<2^127.) This is a literal bridge, not a probabilistic replacement of the debt.

**New aggregate high-debt theorem, conditional only on there being an escaping component and using Principia's proved quadratic declaration.** For an escaping odd a, let B_N be its odd basin below X_N. For any m and b,
```
Σ_{x∈B_N: S_m(x)<b} p(x) ≤ X_N·2^{(b−αm)/4}.
```
There are at most X_N positive integers in the basin, and the pointwise bound above holds on each. In particular for **every** m≥128N and b=10N, this low-7/4-debt mass is at most 2^(5−3N/10). Subtract from quadratic:
```
Σ_{x∈B_N: S_m(x)≥10N} p(x) ≥ cN² − 2^(5−3N/10)
```
for all sufficiently large N and all m≥128N. Each counted x is physically named and weighted by the actual reciprocal score debt, not by the volume of an abstract cylinder. This transfers quadratic lower pressure to the *finite terminal value* of the 7/4 debt, not merely to its all-time supremum.

The needed opposing estimate is now precise: show the same high-debt weighted price is o(N²), or a constant upper bound incompatible with the lower one. The existing Haar 7/4 debt law and short-height cylinder transfer do not give it: at m≈128N, a positive-7/4 debt word may have K≈221N, whereas the physical window has only 18N+5 binary address bits. This is a precise horizon mismatch, not evidence against the source's result. The new finite target avoids claiming that a shrinking aggregate cost on the formal system by itself proves positive-integer descent.

Archive bridges: [immutable-source run credit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_run_credit_interface_20261011.md), [coupled golden thresholds](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/procgen_bridges_20260923_lrc_amm_collatz.md), [signed one-out-edge shape atlas](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_one_out_edge_systems_20260930.md). The exact [all-exponent reverse log-horizon union](https://github.com/eliottcassidy2000/each-problem/commit/e3bf6a8a69b9741d36394070fddf0a5882a149e4) similarly warns against passing beyond the physical address horizon without an extra argument.

## Reproducible source retrieval
Public metadata https://huggingface.co/api/datasets/principia-math/collatz-campaign; use pinned resolve SHA above for data/verified.parquet, SHA256 cf6500b71bff0646db211db6762dde6a16bb4d7e9d08095e7f5c3696fda029f3, and data/environments.parquet, SHA256 04ec0d217a9b63a30cef5b91057b288ebd20bb48ea19021a6c4fbc7f129437f7. Filter verified rows by ledger_line in {5089,...,5095}; inspect decls.lean_statement and lean_proof. Source release at 2026-12-30 04:32 UTC includes 4161 ledger entries, not a new rebuild. The current linked dataset specifically says Collatz remains open.
