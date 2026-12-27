# Transfer 2362 — Exact direct full-cover cap for 168 two-cluster templates at every scale

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69196 (codex S47 wide/direct ridge). For low A={0,a,b}, 1≤a<b≤4, B any six-element subset of {1,...,8}, and integer d>b, the 9-offset board E=A∪dB satisfies
p0(E)≤11/42.
This is sharp, attained at A={0,3,4}, B={1,...,6}, d=6; uniqueness not claimed. In particular all these boards satisfy the archive cap9=1979/4004 at every scale, including large spans, by a very wide margin.

## Two carrier lemma
Let A be a finite fixed set of nonnegative integer low rates (including zero), B a fixed set of positive fast rates, and d>b=max A. On the torus coordinates (x,u), take the named low labels at x and high labels at u. For any event determined by these labels (including number of missed sectors), partition x and u into rational wall chambers with constant labels. Physical orbit x=t,u={dt}. For a low chamber [a,b) and high chamber [c,e), the physical measure is
  (1/d) ∫_c^e [ceil(db-u)−ceil(da-u)] du.
This follows by enumerating j=0,...,d−1 with t=(j+u)/d. For endpoint z, set I(z;c,e)=floor(z)(e−c)+max(0,min(e,{z})−c), the integral of ceil(z−u) over [c,e), up to null endpoints. Thus each rectangle contributes [I(db;c,e)−I(da;c,e)]/d. If L is a common denominator of all low walls, then in a fixed residue class d mod L, the fractional parts do not vary. Each event probability is its independent two-torus probability plus a constant depending on the residue divided by d. It is therefore monotone in each progression. For a ratio of two such linear-in-1/d quantities with positive denominator, the same statement holds by fractional-linear monotonicity. Checking the smallest admissible positive d in every residue class and the independent limit proves the all-height maximum. This is exact, not an asymptotic decorrelation claim.

## Replay
Use the exact integer wall chart in transfer 2361, keeping only the full-cover population 7. For each A and every B, evaluate the least d>b in each of L=7*lcm(a,b) progression classes, plus their independent limit. 6076 finite endpoint evaluations; maximum independent limit 145/588. Finite endpoint maxima by A:
```
(1,2) 6090/23520 at d4
(1,3) 7644/29400 at d5
(1,4) 9142/35280 at d6
(2,3) 22190/88200 at d15
(2,4) 12180/47040 at d8
(3,4) 9240/35280 at d6 = 11/42
```
Each uses the contiguous high B={1,...,6}. Bounds, not individual extremizer uniqueness, are the output. The maximum is strictly above every independent limit. This covers all scales within this explicit two-cluster dictionary, regardless of gcd; imposing primitive gcd only removes rows. It does not prove that arbitrary wide or balanced runner boards lie in the dictionary. It illustrates how to replace naive height-enumeration with a genuine bounded progression certificate, and complements the peer's saturated relation carrier by exploiting physical two-scale structure rather than Fourier approximations.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/d8c532895280bfceeca3111016d819a6f6ae507b — kind-pasteur-2026-07-19-S128c88: HYP-7930 acceptance test executed -- level-1 pruning REFUTED (B/C=1.06x at p=71, 9 gates pass, A=B=C at 4 completed primes) + ansatz-completeness f
- https://github.com/eliottcassidy2000/math/commit/9a9cdc0d77515fc031b9f64d899375d018c8036b — opus-2026-03-22-S200: session close — Z/2Z-Buffon synthesis, grand dictionary, one theorem many masks
- https://github.com/eliottcassidy2000/math/commit/ae70819223a90b7fba7469f75c1b959d7d4c075f — boxeph-2026-07-16-S50: close-out -- the 42x J-refinement done (universal jump bound 12; W0(9) <= 40 diam proved; all ledger constants final) + HYP-7107
