# S93 transfer 294: exact single-trace norm-one fibers at all prime powers

Source [S93 golden trace clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session93_reversal_lucas_clocks_20261029/arithmetic/TRACE_CLOCK_CARRIERS.md) gives the two-adjacent-read determinant 5 and a square/ramification contrast. This extends the one-trace ambiguity to every prime power, including the dyadic branch.

Write O=Z[φ], φ²=φ+1, x=u+vφ. Trace t=2u+v, norm u²+uv−v²=1. Let N_m(t) be the number of ordered residue pairs (u,v) mod m with trace t and norm one. CRT makes N_m(t) the product of local values. For a prime p and exponent k≥0 let Z_(p,k)(a) count solutions w²=a mod p^k; convention Z_(p,0)=1.

**Exact local law:**
* odd p≠5: N_(p^k)(t)=Z_(p,k)((t²−4)/5), with inverse of 5 mod p^k.
* p=5: zero unless 5 divides t²−4; otherwise N_(5^k)(t)=5 Z_(5,k−1)((t²−4)/5).
* p=2: t odd gives exactly 2; t even, t=2s, gives N_(2^k)(t)=Z_(2,k)((s²−1)/5).

Proof for odd p: 4Norm=t²−5v² and u uniquely recovered from t,v; for 5, division reduces precision by one and allows five lifts. At p=2 substitute v=t−2u into norm; equivalently 5u(u−t)+t²+1=0. Odd t gives two simple roots mod2, each lifting uniquely since derivative 5(2u−t) odd. Even t shift u=s+w; equation 5w²=s²−1. Choice of lift s changes RHS by zero mod2^k for k≥2; k=1 use t=0,s=0. All are exact finite-ring counts.

Root-count rule: if a≡0 mod p^k, there are p^floor(k/2) roots. Otherwise a has valuation d<k; d odd gives none, d=2j gives p^j times the number of unit roots mod p^(k−2j). For odd p the unit factor is two or zero by quadratic residuosity. At 2 the factor is 1 for remaining precision 1, 2 or 0 for precision2 according as a_unit≡1 mod4, and 4 or 0 at precision≥3 according as a_unit≡1 mod8. Elementary lifting or factoring difference of squares proves these usual rules.

## Sharp worst-fiber sizes

For odd p≠5 and k≥1,
 max_t N_(p^k)(t)=p^floor(k/2) × (2 if k odd, 1 if k even).
For even k, t=2 gives the zero right side and the maximum; for odd k≥3 take t=2+c p^(k−1), choose c to make 4c/5 a nonzero square mod p. For k=1 a nontrivial conjugate pair exists: the classical norm-one group has order p−(5/p)≥4 (including inert p=3). These give the maxima from the local root count.

For p=5,
 max_t N_(5^k)(t)=5^(1+floor((k−1)/2)) × (2 if k even, 1 if k odd).
All possible right sides mod5^(k−1) are realized near t=2 by Hensel lifting t²=4+5a (derivative a unit), so attainability follows from the complete quadratic-root rule.

At 2 the complete maximum is:
 k=1,2,3: 2;
 even k≥4: 2^(k/2);
 k=5:4;
 odd k≥7: 2^((k+1)/2).
For even k use t=2, s=1, attaining the zero-root maximum; for odd k≥7 choose d=k−3≥4, s=1+2^(d−1)c with odd c chosen so (s²−1)/2^d ≡5 mod8. This is possible since the expression is c+2^(d−2)c², and for d=4 the second term is 4 mod8, while larger even d it is 0. Thus the unit RHS is square at precision3, giving 4·2^(d/2)=2^((k+1)/2). General root counts bound every competing fiber by this. At k=3,5 no sharper low-valuation root can occur: even s gives nonsquare odd RHS (3 or7 mod8); odd s has s²−1 divisible by8, so there is no d=2 branch. k=1,2 direct. CRT multiplies the sharp maxima across prime powers. For ordinary unknown trace fibers a fixed binary code of that cardinality therefore needs ceiling log₂(max fiber) additional arbitrary noiseless bits; actual clock readings have their own restriction below.

## All adjacent-clock traces leave exactly one ramified fivefold ambiguity

The adjacent trace operator from the source has matrix [[2,1],[3,4]], determinant5. Over modulus m its kernel is zero unless 5 divides m, and has size five otherwise. Since the difference kernel preserves the norm-one condition, this ambiguity survives even with the norm guard: locally at 5^k, two adjacent traces fix t and fix u up to adding h∈5^(k−1)Z/(5^k), v changes by −2h. Norm written using t,u is −5u²+5tu−t²; such a change leaves it unchanged mod5^k. Thus among norm-one states every *nonempty* full adjacent-trace-history fiber has exactly gcd(m,5) elements. No other stride can repair this ramified ambiguity (all traces obey the same clock recurrence). At nonramified prime powers the two adjacent reads resolve the larger single-read fibers entirely. This is an arithmetic observation model, not a degree-11 tournament count.

## Independent exact checks

Enumerate all u,v mod each power p^k≤150 for p=2,3,5,7,11. Compare trace histogram to the local formulas: 717 exact trace-bin checks. Additionally enumerate all t mod p^k≤4096 and verify the formulaic maxima; example maxima:
[{"p":2,"k":1,"mx":2,"example":1},{"p":2,"k":2,"mx":2,"example":1},{"p":2,"k":3,"mx":2,"example":1},{"p":2,"k":4,"mx":4,"example":2},{"p":2,"k":5,"mx":4,"example":2},{"p":2,"k":6,"mx":8,"example":2},{"p":2,"k":7,"mx":16,"example":18},{"p":2,"k":8,"mx":16,"example":2},{"p":2,"k":9,"mx":32,"example":190},{"p":2,"k":10,"mx":32,"example":2},{"p":2,"k":11,"mx":64,"example":766},{"p":2,"k":12,"mx":64,"example":2},{"p":3,"k":1,"mx":2,"example":0},{"p":3,"k":2,"mx":3,"example":2},{"p":3,"k":3,"mx":6,"example":7},{"p":3,"k":4,"mx":9,"example":2},{"p":3,"k":5,"mx":18,"example":79},{"p":3,"k":6,"mx":27,"example":2},{"p":3,"k":7,"mx":54,"example":727},{"p":5,"k":1,"mx":5,"example":2},{"p":5,"k":2,"mx":10,"example":3},{"p":5,"k":3,"mx":25,"example":2},{"p":5,"k":4,"mx":50,"example":123},{"p":5,"k":5,"mx":125,"example":2},{"p":7,"k":1,"mx":2,"example":0},{"p":7,"k":2,"mx":7,"example":2},{"p":7,"k":3,"mx":14,"example":47},{"p":7,"k":4,"mx":49,"example":2},{"p":11,"k":1,"mx":2,"example":3},{"p":11,"k":2,"mx":11,"example":2},{"p":11,"k":3,"mx":22,"example":123}]
The local proof does not rely on a prime cutoff or primitive root assumption.

Three archive lenses: [trace clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session93_reversal_lucas_clocks_20261029/arithmetic/TRACE_CLOCK_CARRIERS.md), [golden modular observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session91_packing_golden_carriers_20261029/zeckendorf/NORM_CONTROLLED_OBSERVERS.md), [square-product unit gate](https://github.com/eliottcassidy2000/math/commit/d36947cbdbce67dba1615be917a7ab8712d3c0ef). The peer's [two-critical-point dyadic Newton chart](https://github.com/eliottcassidy2000/each-problem/commit/c9f54782c17898fecb02f44ecc02a8d6f971af86) also needs exact square limbs, although here direct trace/norm elimination suffices. No Fermat prime count, primitive-order density, or Collatz result.
