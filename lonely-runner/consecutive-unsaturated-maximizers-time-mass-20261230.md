# At unchanged clearance, adding one consecutive speed can more than halve live time

30 December 2026. Extends the [saturated rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/36f63450f354f0410acc4bfe00bbe98a05c9eab0), [even second-rank phases](https://github.com/eliottcassidy2000/each-problem/commit/5515d379b768d804bb982fb3141e95c9cc4c7496), and [13-speed near-maximal mass](https://github.com/eliottcassidy2000/each-problem/commit/ef12bed052909e04f136b232cf22f19f24c95907). Consecutive speeds only.

Let c_j(t) be the jth smallest among ||kt|| for 1≤k≤n. Put n=j(q−1)+r, 0≤r<j, q>j≥2. The exact maximum is 1/q. All its maximizers are reduced a/q, plus precisely the two additional phases ±1/(jq) if r=0. No additional phases occur for r>0.

At equality the old strict-bad-difference coloring yields q equally spaced phases in one class of indices modulo h, at a reduced time a/(hq). Then h(q−1)≤n, hence h≤j because q>j. A full positive-index period has 2h−1 strict bad hits.

- If 2≤h<j write j=Lh+s, 0≤s<h. For s>0, n≥Lhq since sq≥q>j. Thus there are ≥L(2h−1)≥j strict hits (L(h−1)≥s). For s=0,L≥3, the first L−1 periods give ≥(L−1)(2h−1)≥j. For s=0,L=2, q≥5 and n≥hq+hq/2; after the first period the next half-period contains at least one of the symmetric strict hits at indices ±a⁻¹ mod hq. This again gives ≥j hits. All are impossible.
- If h=j, the first n positive indices omit j−r−1 of the hq−1 nonzero indices. Of the 2j−2 strict nonzero hits at least j+r−1 survive. So r=0 is necessary; all omitted indices must be hits. By reflection this means ||ka/(jq)||<1/q for k=1,…,j−1. The k=1 test permits representing a up to sign by x∈[1,j−1]. If x>1 the first multiple kx≥j occurs by k=j−1 and lies in [j,2j−2], outside the strict interval (jq≥3j). Thus x=1 and a=±1. Conversely at these phases the only strict hits are the first j−1 speeds.
- h=1 gives all reduced a/q, as before.

Independent replay: 307,558 rational breakpoint probes in the ranges 2≤j≤7, j<q≤13, 0≤r<j, 0≤a/b≤1/2 reduced with b≤2n; no discrepancies. Enumerating all such fractions suffices for the check because the order statistic is piecewise affine and every breakpoint is such a fraction. The theorem is analytic, not finite extrapolation.

## Exact near-optimum time measure

Put s=q−j+r. Around reduced a/q there are j−1 strict low multiples of q. For right motion the fastest decreasing tied tent has largest index b modulo q, where b is the least positive representative of −a⁻¹. Its magnitude is
    K_b=(j−1)q+b for b≤s,
    K_b=(j−2)q+b otherwise.
The condition is exactly whether the largest index with that residue fits inside n. The reflected phase gives the left slope. If r=0, around the extra maximizer 1/(jq) the relevant tied speeds are j and n, with left magnitude j, right magnitude n. The reflected extra maximum interchanges them.

For 0<η<1/(8n²), each maximum's collar has unchanged slopes and is disjoint from other collars. Every breakpoint has denominator ≤2n; the distance between distinct such fractions is ≥1/(4n²), and nonmaximal breakpoints have deficit ≥1/(2nq). Outside the collars, the affine pieces have deficit at least the collar radius, from the endpoint slopes and breakpoint deficit. Therefore exactly
    meas{t mod1:c_j(t)>1/q−η}
      =2η [Σ_{1≤b<q,(b,q)=1} 1/K_b + 1[r=0](1/j+1/n)].

At j=2, q=7, n=12 vs 13, both exact maxima are 1/7. Adding speed 13 eliminates ±1/14 AND changes the b=6 slope magnitude from 6 to 13. The exact time coefficients are 4991/1980≈2.5207070707 and 30233/25740≈1.1745532246. The second is less than half the first, with exact difference 2(1/2+1/12+1/6−1/13). Thus max clearance alone can seriously overstate the success of near-optimum phase sampling.
