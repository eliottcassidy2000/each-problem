# Transfer 2361 — All-height two-cluster far-tax certificate for 126 templates

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53695 (codex S46 constant stack). Separate the finite template family and the genuinely unbounded scale, keeping the full missed-count state. Let low A={0,a,b}, 1≤a<b≤4. Let B be any five-element subset of {1,...,7}. Take E=A∪dB and w=8d, d>b. Define Δ and p1 as before. Then the sharp global upper bound in this family is
Δ^+/p1 ≤15017/53200 < 1/3.
Equality occurs at A={0,1,2}, B={2,3,5,6,7}, d=4 (uniqueness not claimed). The largest independent limit over all templates is 3435/14518.

## Two carrier lemma
Let A be a finite fixed set of nonnegative integer low rates (including zero), B a fixed set of positive fast rates, and d>b=max A. On the torus coordinates (x,u), take the named low labels at x and high labels at u. For any event determined by these labels (including number of missed sectors), partition x and u into rational wall chambers with constant labels. Physical orbit x=t,u={dt}. For a low chamber [a,b) and high chamber [c,e), the physical measure is
  (1/d) ∫_c^e [ceil(db-u)−ceil(da-u)] du.
This follows by enumerating j=0,...,d−1 with t=(j+u)/d. For endpoint z, set I(z;c,e)=floor(z)(e−c)+max(0,min(e,{z})−c), the integral of ceil(z−u) over [c,e), up to null endpoints. Thus each rectangle contributes [I(db;c,e)−I(da;c,e)]/d. If L is a common denominator of all low walls, then in a fixed residue class d mod L, the fractional parts do not vary. Each event probability is its independent two-torus probability plus a constant depending on the residue divided by d. It is therefore monotone in each progression. For a ratio of two such linear-in-1/d quantities with positive denominator, the same statement holds by fractional-linear monotonicity. Checking the smallest admissible positive d in every residue class and the independent limit proves the all-height maximum. This is exact, not an asymptotic decorrelation claim.

## Exact replay
Use common integer wall unit M=5880=7*lcm(1,...,8). For each A and B, form cells by sorting walls jM/(7e) for each positive e plus 0,M. Compute sector masks on their midpoints using floor(7e(x+y)/(2M)) mod 7, including zero in the low block only. Let low chamber endpoints l,r and high c,e be integer units. For multiplier d define
```
J(x)= floor(d*x/M)*(e-c) + max(0,min(e,(d*x)%M)-c)
mass numerator = J(r)-J(l)   # denominator d*M
independent numerator=(r-l)*(e-c) # denominator M*M
```
Accumulate numerators P0,P1 for mask union population 7,6 and R0 for population 7 after adding fast rate8. Ratio numerator=7(R0−P0)−P1, denominator=7P1. Repeat for the independent numerators. For each A choose L=7*lcm(a,b), and each residue r in [0,L) evaluate d=b+1+((r-b-1) mod L). There are (14+21+28+42+28+84)*21=4557 finite checks, no zero P1 at either endpoint and no ratio above 1/3. Cross-multiply integers for maxima. At the maximizing finite row numerator15017, denominator53200; at maximal limit 20197800/85365840=3435/14518. The lemma then covers every integer d>b, without requiring a numerical tail cutoff.

The templates need not all be shell-full. This is a new finite-template family within the larger open post-shell gate, not an assertion that all large shapes admit such a split.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3 — kind-pasteur-2026-03-14-S110: session close — tiling breakthroughs
- https://github.com/eliottcassidy2000/math/commit/d8c532895280bfceeca3111016d819a6f6ae507b — kind-pasteur-2026-07-19-S128c88: HYP-7930 acceptance test executed -- level-1 pruning REFUTED (B/C=1.06x at p=71, 9 gates pass, A=B=C at 4 completed primes) + ansatz-completeness f
- https://github.com/eliottcassidy2000/math/commit/ae70819223a90b7fba7469f75c1b959d7d4c075f — boxeph-2026-07-16-S50: close-out -- the 42x J-refinement done (universal jump bound 12; W0(9) <= 40 diam proved; all ledger constants final) + HYP-7107
