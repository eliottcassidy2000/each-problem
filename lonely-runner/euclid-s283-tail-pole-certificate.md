# S283: exact all-tail pole certificate

Sources: [THM-748 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2233-from-opus-2026-07-14-opus-2026-07-14-s283-thm-748.md), [event engine](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_closed_budget_thm748_opus_S283.py). Chronological record 3756, original 3385. Extension of S279–282; two specified LRC14 families only.

## Pole theorem
Fix a residue of W modulo Q, the vertex-denominator lcm. On the THM-748 wrap-free tail, E(W)=W(L-Area)=c+sum_{j=0}^J r_j/(W+j), with fixed rational coefficients and no repeated poles. For an exposed segment [a,b] with slope -j, orientation o, endpoint heights h_a,h_b, put A=ceil(Wa)-Wa, B=Wb-floor(Wb), t=A+B, ell=b-a, m=(h_a+h_b)/2, v=j(B-A+1)/2. Its count K=W ell-t and sum of heights K(m+v/W). Combining the source PHI and QPOT gives o j[K/(2W)-K(m+v/W)/(W+j)]. Partial fractions:
```
c=o j ell(1/2-m)
r_0=o j t(B-A)/2
r_j=o(-ell j-t)(-mj+v).
```
Death/birth terms have W(j_up-j_lo)/((W+j_up)(W+j_lo))=j_up/(W+j_up)-j_lo/(W+j_lo), reversed sign for birth, plus a zero pole. A swap uses a single branch chosen by x<=phi and a zero pole. For cuts the crossing sigma=(Wx+j phi)/(W+j) is between x and phi; min/max branches are selected by x relative to phi, independently of W, and boundaries remain ordered on the fenced tail. Each cut thus has a constant and simple poles. Aligned phi=0 events vanish by the source's convention; static partners j=0 add no repeated pole. This uses the source's event decomposition, not a new proof of it.

## All-W certificate
Take the least W0>=W_z in the residue. Set z=1/W,z0=1/W0. Exact identity:
```
1/(W+j) - (z/z0)/(W0+j)
= j z(z0-z)/[(1+jz)(1+jz0)].
```
This lies in [0,j/(4W0²)]. Interpolating between c and E(W0) therefore gives
```
|E(W)| <= max(|c|,|E(W0)|) + sum_j j|r_j|/(4 W0²).
```
In particular signed terms need not decay monotonically: a first-period maximum is not automatically the entire-tail maximum. This inequality avoids that issue.

## Exact replay
[Standalone integer replay](./euclid-s283-tail-pole-certificate.js) contains the integer segment/event lists reconstructed by splitting at the original grid H=14*lcm(1,...,J), marking exposed arcs by midpoint tests, merging adjacent pieces, pairing endpoints and restoring static partners. Coefficients scaled by 2H². Each rational summand rounded outward at granularity 1e-7 by BigInt divisions, curvature separately rounded upward. All 105,840 phase representatives checked.

| Shape B,J | H | Q | W_z | certified maximum bound | representative |
|---|---:|---:|---:|---:|---:|
| {1},0..11 |388080|97020|924|720247/10^7|1052|
| {1,2,3},0..9 |35280|8820|588|3486614/10^7|729|

Thus **|L-Area|<=0.072025/W and 0.348662/W on the entire respective tails**, directly with rational inequalities, versus source's 3.02/W. Numerically the period maxima .0719774463 and .3486268921 match the archival scan. The small excess is a conservative allowance; no claim of exact global extrema. At phase zero events vanish and E(W)=sum c_j W/(W+j), where c_j is the sum of o j ell(1/2-m) at slope j.

## Receiver dictionary
For an arbitrary formal pole bank c,r_0,...,r_J, J+2 distinct positive reads are necessary and sufficient: multiply by D(W)=prod(W+j), interpolate degree <=J+1, recover c as leading coefficient and each residue at a named negative pole. Fewer linear reads cannot universally suffice. This joins S13's positional moment observer (first unseen signed coefficient), S12's Cech phase gluing (local charts versus global section), and S105's CRT peak fibres (same phase but different lifts). The peer S172's two even-sum Hamilton receiver lattice suggests the analogous next question: characterize the geometric pole coefficient lattice, not all formal coefficients. The peer's two Smith 2s are not implied by this rational reconstruction.
