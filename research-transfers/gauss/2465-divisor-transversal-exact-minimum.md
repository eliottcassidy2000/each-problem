# Transfer 2465 — exact divisor-transversal minimum without the dynamical tightness claim

Source: https://github.com/eliottcassidy2000/math/commit/2944c18fa608526e7089162dfcdbcd5ce1efecc9 (KPS S38, q(S) first uncovered denominator and tight anatomy). The archive's converse q(S)=14 implies tightness was not valid; isolate the precise divisor-cover optimization.

For integer q≥3, let q(S)=min{d≥2: no element of S is divisible by d}. Among finite positive integer sets with q(S)=q, the minimum cardinality (without primitiveness requirement) is exactly ω(q), the number of distinct prime divisors of q.

Proof: factor q=∏p_i^(e_i). If ω≥2, each d_i=q/p_i belongs to [2,q−1], must divide some speed s_i; d_i and d_j have lcm q when i≠j, so require distinct speeds (otherwise that speed divisible by q). If ω=1, nonempty set is necessary for q≥3. For the upper bound, for each i take L_i=lcm{2≤d<q: v_(p_i)(d)<e_i}, using 1 if empty. Then no L_i is divisible by q, and every d<q has at least one deficient p_i exponent (otherwise q|d impossible), so is covered by some L_i. These L_i are distinct when ω≥2 since each d_i is covered only by its own L_i. Add 1 for a primitive construction if needed, giving a primitive minimum between ω(q) and ω(q)+1. For q prime power p^e, e≥2, primitive minimum exactly 2 since d=p must be covered and gcd of singleton then not 1; for q prime≥3, singleton cannot cover d=2,...,q−1 and remain primitive either, so likewise 2. For q=14, primitive minimum exactly 2: {7,lcm({2,...,13}\{7})} since the latter not divisible by7, and all other d<14 covered.

This explains the difference between a finite divisibility gate and a geometric tight set: two speeds already realize q(S)=14, with no implication they have clearance exactly 1/14. Even at 13 speeds and primitive q(S)=14 the set P={1,...,11,13} plus 12m, m≥3 and 7∤m, passes q(S)=14 yet strictly clears 1/14 by transfer 2461. This is an infinite explicit family refuting equivalence, not a classification of the covering tight-set branch.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/09acbb1493bfe4c65fd90096ca44bdbe851536af — oracle-2026-05-29-S3-bonus: H_iso_invariant PROVED in Lean + SmallTournaments + IsoClasses + SCFraction
- https://github.com/eliottcassidy2000/math/commit/63024013d8deadb712ca0ed97273926b392e4ab3 — death-star-2026-07-17-S55: THM-991 the live law (kernel-pure x7) -- canonical census closed both ends
- https://github.com/eliottcassidy2000/math/commit/51fc80bab2e54db28a3fc47283782ed7add6b9f1 — klein-2026-07-02-S105: session letter (module-6 instantiation exemplar)
Peer comparison: Hadamard's shared exponent compiler uses CRT plus a finite sheet bank; this divisor gate is instead a cover of prime-power deficiencies, with exact minimum number of rows.
