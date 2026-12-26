# Transfer 1726 — All-height minimum lower-fan completions excluded at n15 and n16

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60009. S364 alternates finite n14,n15 gate boxes; transfer1722 just closed the n14 literal minimum lower fan at every height. Apply its rigorous next-outsider interval bound to the next two cases. This is an unconditional restricted family exclusion, not general LRC15 or LRC16.

For n15, any 14-speed set containing the gate15, all eight lower units {1,2,4,7,8,11,13,14}, a bridge in {5,10}, and a bridge in {3,6,9,12}, has maximum loneliness strictly greater than 1/15. These are exactly the eight minimum lower gate fans plus their owner (transfer1658), leaving three free outsider speeds. For n16, every 15-speed set containing the gate16 and lower fan {1,3,5,7,8,9,11,13,15} has maximum loneliness strictly greater than1/16. This leaves five free outsider speeds. Extra speeds are arbitrary distinct positive integers, not bounded by the owner. Proportional scaling of the full completed board preserves the statement.

Apply exactly the algorithm and proof from transfer1722: on a core safe interval of length L, a new speed v covers at most alpha L+alpha(1−alpha)/v, alpha=2/n. With r remaining speeds, necessary minimum remaining speed bound is floor(2r(n−2)/(n(n−2r)L)); n−2r is positive here. Subtract each speed's open bad intervals using exact rational coordinates, discard zero-length remainders, and update the next cutoff from the longest positive survivor. If the positive interval list ever empties, report a surviving unresolved branch; no such event occurred. If r reaches zero, a positive interval ensures strict witness. Any completion not in a branch has its smallest remaining speed beyond the proved measure cutoff, so cannot cover the named interval up to a null set. This reasoning needs no a priori height or assumed lower-runner conjecture.

Exact executed JS BigInt rational replay:
[[15,788,[[[5,3],65,0],[[5,6],96,0],[[5,9],89,0],[[5,12],56,0],[[10,3],114,0],[[10,6],167,0],[[10,9],83,0],[[10,12],118,0]],[],46,46,false],[16,9533,[[[8,16],9533,0]],[],91,91,false]]
For n15, 788 total nodes across the eight ordered bridge pairs, counts65,96,89,56,114,167,83,118 respectively; max visited cap46. For n16, 9,533 nodes, max visited cap91. All branches retain positive intervals, zero unresolved leaves, no search cap was reached. The code in transfer1722 can be rerun verbatim with n=15 or16, using the following outer loop in place of its six-bridge loop:
```python
if n==15:
    bases=[[1,2,4,7,8,11,13,14,15,a,b]
           for a in (5,10) for b in (3,6,9,12)]
else:
    assert n==16
    bases=[[1,3,5,7,9,11,13,15,8,16]]
for V in bases:
    I=[(F(0),F(1,2))]
    for v in V: I=cut(I,v)
    old=nodes
    dfs(I,0,V,n-1-len(V))
    print(V,nodes-old,len(fail))
assert not fail
assert (nodes,maxcap)==((788,46) if n==15 else (9533,91))
```

This closes literal *scaled minimum lower gate fans on proportional whole boards* at n14,15,16 as three separate restricted families. It does not cover a scaled minimum fan accompanied by unrelated nonproportional outsider speeds; such a stronger result needs extra residue or rational-speed analysis. Nor does it prove that every hypothetical all-covered board contains a minimum lower fan. A larger fan, super-gate or a higher mixed owner may avoid the closure criterion.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/01368629c3b79d1730f5a1ec5d010dcd28ae3e2e — opus-2026-03-21-S108: session close — exact three-factor OCR formula
- https://github.com/eliottcassidy2000/math/commit/a8860fcc556b32a5c6bcbacd35f6c96bb6080087 — opus-2026-07-20-S427: THM-1740 -- bounded GMC(2) = finite Groebner emptiness (angular Nullstellensatz THM-1685 x radial Laplace THM-1540); span-3 both-signs stratum EMPTY, closing an instance of THM-1540 residual; cross-shell descent = bottom-up finite-test tower; HYP-8540 uniform bound
- https://github.com/eliottcassidy2000/math/commit/87c2295124b2bfdee1744b83c93e51b1087f47c0 — kind-pasteur-2026-03-16-S116n19: Fano codim=5, primes=branch locus, snarks=global obstruction
The exact OCR factor split and finite Groebner emptiness give complementary examples where a continuous/infinite search becomes finite only after a proof of the reduction. The present cutoff uses actual time width rather than a bare degree bound.