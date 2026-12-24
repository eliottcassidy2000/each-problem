# S130: exclude a whole weak-ratio band from the unit budget

Archive pass 194, final index3905. Recovered the precise source from reconciled manifest receipt [b2ee52b3, July16 S130 UnitBudget checkpoint](https://github.com/eliottcassidy2000/math/commit/b2ee52b3ce4a5bf2b07594fa1b59d55e6685b593); no broadcast found on that date. Source works on exact single duty 2λ on the unit interval and the intended 1/27 rung, build in flight. Do not confuse with same S130 label on July19/20. This pass gives a fresh all-order mathematical improvement to [S129](https://github.com/eliottcassidy2000/each-problem/commit/07e812a5ccd8117cfa5f43dd02fed0d67fe6c2ff), not a Lean recompile or a best-known bound. Roots S128 union forest, S126 centered-comb lifts, S123 paired clock phase. Peer Parmenides actual terminal labels and Cauchy boundary parity motivate excluding a named graph of exceptional ratios rather than applying identical scalar edge bounds.

## Theorem
Let n≥5 distinct positive integer speeds, B=2n−2, and integer r≥1 satisfy
 n>2r(r+1), M=B−r≥max{r(r+1),3(B+1)/4}.
Then there is a time with all distances to integers at least
  λ_{n,r}=1/[2(n−(n−1)/M)].
In particular n13,r2,M22 gives λ=11/274≈.0401459854, improving the S129 elementary 276/6889 (while nowhere near 1/14).

## Pair ratio band
Let d≥2/(B+1), d<1. For positive speeds reduce their ratio to coprime a<b. The measure μ of their simultaneous centered duty-d arcs on a unit period always contains the common zero-center intersection d/b. When b≤M, this is ≥d/M. If b≥B+1, condition on bt: there are b equally spaced phases of at; at least floor(bd) lie in each arc of length d. Thus μ≥d floor(bd)/b≥2d²/3≥d/M by the assumption M≥3(B+1)/4.

It remains M<b≤B. Put s=B+1−b ∈{1,…,r}; if a≤s, label the pair exceptional. Otherwise the two closest DISTINCT-center pairs of arcs are at signed distances ±1/(ab). Indeed Bezout gives differences of centers bi−aj=±1 mod ab. They are distinct from each other and the common-center pair (ab≥3 here) and all pair intersections are disjoint up to endpoints, since each single family's arcs are mutually disjoint for d<1. Radii are d/(2a),d/(2b). Their overlap at distance1/(ab) is
 min(d/b, (d(a+b)/2−1)/(ab)),
which is positive since a+b>B+1. From d(B+1)/2≥1 we have each of the two overlaps ≥d(a−s)/(2ab), so
 μ≥d/b [1+(a−s)/a] ≥ d/b [1+1/(s+1)] ≥ d/M.
For the last inequality, b−M≤r, M≥r(r+1), hence (b−M)/M≤1/(r+1)≤1/(s+1). Thus only the finite weak ratio bank {(a,b): M<b≤B, a≤B+1−b, gcd(a,b)=1} can fail to meet d/M.

## Connectivity and unit budget
There are at most ∑_{s=1}^r s=r(r+1)/2 distinct ratios in that bank; at a fixed speed, each ratio supplies at most two exceptional neighbors, one above and one below, hence exceptional degree≤r(r+1). The complement graph must be connected: if disconnected, any nonempty component C has every outside vertex exceptional to every inside vertex, implying |C|≤r(r+1) and n−|C|≤r(r+1), contradicting n>2r(r+1). Choose a spanning tree of nonexceptional edges. At each edge intersection≥d/M. The exact single unit mass is d (from periodicity, including both clipped half-arcs), so the S128 forest inequality gives union≤nd−(n−1)d/M. This is strictly <1 for d below 1/(n−(n−1)/M), approaching that threshold from below. The latter is >2/(B+1) since M<B. A compactness limit avoiding all open bad arcs gives the stated λ. Entirely elementary.

For n13: B24, r2, M22, weak ratios at most (1,24),(1,23),(2,23). Each named speed has at most six such neighbors, so any partition of thirteen contains at least one strong pair crossing it. Tree intersection cost≥12d/22; thus union≤137d/11, giving d=11/137 then λ11/274. No full clock-isomorphism assertion; only actual pair ratios.

## Independent exact small check
At λ=11/274 use d=11/137, pair Bernoulli formula from the centered comb:
 μ₂=d²+[B₂({(b−a)d/2})−B₂({(b+a)d/2})]/(ab).
For all coprime 1≤a<b≤250 one may compare integer numerators with d/22. The analytic proof is unbounded in a,b. The two nearest-center overlap argument is exactly the extra mass hidden by the formal unit budget; no multi-clock independence assumption. Further improvement requires larger joint intersections or better structural constraints, not pretending the source LRC conjecture has been formalized.

The exact pair check was executed: 19,023 coprime distinct pairs through b250, three excluded weak ratios, zero failures of μ₂≥d/22 on all other pairs. Minimum attained at (1,22), μ₂=11/(137·22), so the uniform strong-edge tariff itself is sharp at this duty. Integer replay: with R(z) the residue of 11z mod274 and Q(z)=R(z)(R(z)−274), use μ₂=[484ab+Q(b−a)−Q(b+a)]/(274²ab), compare numerator times137·22 against11 times denominator.
