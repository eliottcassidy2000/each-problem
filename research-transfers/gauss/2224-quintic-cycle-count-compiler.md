# Transfer 2224 — quintic-size compiler for exact five-cycle counts

Source https://github.com/eliottcassidy2000/math/commit/48146c8a2dfcbcc447d5b5979b62927cf445eb6a (KPS June 13 S3, THM-498 and Pollock analogy). At order 6 the five-cycle spectrum has a gap, but every nonnegative integer is eventually an exact five-cycle count, with asymptotically optimal exponent in the number of vertices. This is stronger than using repeated copies of a one-cycle atom or a tetrahedral Pollock hypothesis.

Let T_t=C3[TT_t,TT_t,TT_t], the cyclic join of three transitive t-site shores. Any directed simple 5-cycle crosses all three shores, because no cycles lie in one transitive shore; the cyclic orientation implies its number of shore changes is a positive multiple of 3, hence exactly 3. So a cycle uses one contiguous run on each shore, each run's order uniquely fixed by transitivity. Selecting nonempty subsets of total size5 is equivalent to exactly one directed cycle. Consequently
f(t)=c5(T_t)=3 binom(t,3)t²+3 binom(t,2)^2 t
=t³(t-1)(5t-7)/4.
In particular f(1)=0, f(2)=6, and f(t)~(5/4)t^5. A size-five atom with exactly one five-cycle is the transitive tournament on 5 vertices with only its first-last arc reversed: the reversed arc is compulsory in any cycle and the other 4 arcs follow the unique increasing path. More generally its c5 at order n is binom(n-2,3), the tetrahedral sequence, giving a literal Pollock-side subfamily.

For any nonnegative target k, if k<6 use k one-cycle atoms. Otherwise take maximal t with f(t)≤k, subtract f(t), repeat. A disjoint ordered join between the blocks introduces no mixed cycles, so realizes exact k. At each step residual k'< f(t+1)-f(t)=O(t^4)=O(k^(4/5)); summing 3t for the chosen blocks gives
n(k) ≤ 3(4k/5)^(1/5)+O(k^(4/25)).
One rigorous way to see the recurrence bound: choose fixed K such that for k≥K the residual is ≤k^0.9 and each block cost ≤C k^0.2. Induction with a sufficiently large constant proves total cost O(k^0.2); apply that bound to the first residual O(k^0.8) for the sharper leading constant. For any tournament n, c5≤ (n)_5/5 (all cyclic words); thus n≥(5k)^(1/5). The exponent is exactly optimal. No Pollock theorem is assumed, and the construction only claims exact counts in possibly nonstrong tournaments, not a gap-free spectrum at fixed n. Source padding preserves the count at every larger order.

Connection to Hadamard's one-apex clone obstruction: greedy joins preserve supported cycle counts precisely because no new cross cycles arise; requiring strength or a simultaneous second register breaks this closure and motivates marked interfaces.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/60458c7a8ec407ec003269822a3bc280af735ef3 — codex-2026-06-02-S560: transfer n17 gate skip to n14
- https://github.com/eliottcassidy2000/math/commit/5c274c44e8db140570cc42a80e88bd012b0482f7 — opus-2026-03-14-S88: session close — 13 hypotheses, Baer-Fibonacci-quasicrystal unification
- https://github.com/eliottcassidy2000/math/commit/64a7b56e8420186da42ddc754d385e9015e8c640 — klein-2026-06-30-S42: HYP-3741 -- the WITNESS HIERARCHY (k-witness = radius-1 analog of THM-523 q-witness; runners avoid r-nbhd mod p => gap>=(r+1)/p). Proves transversal M-optimal
