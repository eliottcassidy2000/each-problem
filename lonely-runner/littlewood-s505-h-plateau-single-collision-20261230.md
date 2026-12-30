# S505: the hard-ladder Hamiltonian plateau is exact (one invisible collision)

Source [S505 HYP-1969](https://github.com/eliottcassidy2000/math/blob/81c3913665ff6e7ffb2659d7450b149e242f1cd3/05-knowledge/hypotheses/HYP-1969-lrc-h-phase-plateau.md), [reflection](https://github.com/eliottcassidy2000/math/blob/81c3913665ff6e7ffb2659d7450b149e242f1cd3/07-reflections/lrc-h-loneliness-recursion-s505.md), and [S502b all-scale endpoint alignment](https://github.com/eliottcassidy2000/each-problem/commit/2111a42b500976ce518ea27dd25880fd4e28e744). We prove the selected-midpoint plateau for every integer multiple of the denominator n, not just the dyadic sequence. Importantly the stronger claim that all *named* signs stabilize at the first gate is false at n=18: exactly one collision flip is isomorphically invisible to H.

## General midpoint transport

For fixed core Q and threshold 1/n, let [a,b] be the first longest positive safe gap on the unit core circle, and u=(a+b)/2. Assume Q nonempty so phase 0 is unsafe. At scale d multiple of n, the additional unit-speed safe interval [1/n,1−1/n] contains precisely d(1−2/n) full core periods, with both cut endpoints at core phase 0. Hence the first longest gap in the physical ladder is
```
[1/n+a/d, 1/n+b/d],
t_d = 1/n+u/d.
```
All core phases qdt_d mod1 are exactly qu mod1. Only the unit-speed point moves, decreasing from 1/n+u/n toward 1/n as d increases; the observer remains at zero. Thus the full half-turn tournament at these selected times is obtained from one fixed core tournament by moving just one point. Its only sign boundaries are the finite list of core phases and their antipodes in that interval. This proves eventual named stability for every such Q; the exact onset is compiled from the finite list, not guessed from the endpoint debt.

A collision of the moving point with one fixed core point, when no other core point lies at the collision or at its antipode, merely exchanges two names in the half-turn tournament. Near the crossing both vertices have identical adjacency to all others; only the edge between them reverses. A transposition gives an isomorphism, and the tie rule at the crossing picks one of those two orientations. By contrast a single antipodal wall need not preserve H. This explains why the Hamiltonian plateau is weaker than a literal phase-cell plateau.

## Exact n=14 and n=18 hard core deck

Use Q={1,...,n−1}\{s}, with s=6 or 8 respectively. Enumerating exact rational core endpoints and classifying the intervening cells gives these first longest gaps and all longest companions:
```
n=14: [29/168,27/154] and its reflection; u=643/3696.
n=18: [73/198,107/288] and its reflection; u=2345/6336.
```
The direct finite enumeration method is to list and reduce all (nk+1)/(nq), (nk+n−1)/(nq) for 0≤k<q, q∈Q, sort, and test each adjacent midpoint against every q. Width is the rational difference of adjacent endpoints. A positive safe gap contains no other core endpoint in its interior: every equality endpoint of a nonconstant distance function at threshold <1/2 has forbidden points on one side. Thus this finite comparison computes all positive components and their exact widths.

For n=14, among all core phase/antipode walls greater than 1/14 the nearest is 27/308, offset 5/308, associated to q=12. The gate's excursion u/14 is strictly smaller: u/(5/308)=643/60≈10.7167<14. There is no wall anywhere between t_14 and 1/14. Thus the entire named tournament is identical for every d∈14Z_{>0}. Exact Hamilton path DP at the gate gives H=17,826,951.

For n=18, in the interval (1/18,1/18+u/18] there is exactly one wall, the actual core phase
```
q=11: 11u mod1=41/576=1/18+1/64.
```
No antipodal wall lies in that interval, and no other core point coincides with this one or its antipode. Its crossing occurs at real scale d=64u=4690/198=2345/99≈23.6869, strictly between d=18 and d=36. Hence d=18 has one named edge opposite to every d≥36 in 18Z, namely the edge between unit-speed runner and 11d. Those two vertices are interchangeable outside their mutual edge, giving the isomorphism. Consequently H=102,405,804,217 for every d∈18Z_{>0}. This independently explains why the original first gate, double gate and next rung all recorded exactly the same H, although their named phase cells are not identical.

Exact replay: at n14 d14 and d28 subset-ending DP returned 17,826,951 twice, no changed named arcs. At n18 d18 and d36 it returned 102,405,804,217 twice, with precisely the edge (speed1,11d) changed. Positions were computed on the common denominator n d denominator(u), with integer half-turn comparisons; all DP counts are <=18!<2^53. This finite check is supplemental to the all-scale wall argument above.

## Structural bridges

- [S502b alignment invariant](https://github.com/eliottcassidy2000/each-problem/commit/2111a42b500976ce518ea27dd25880fd4e28e744) prices the changing endpoint density; the H phase remains stable independently.
- [S504 rooted path pressure](https://github.com/eliottcassidy2000/each-problem/commit/998022874aa821dc2045817a5d7e0b4726440fae) also shows a local coincident pair is structurally invisible to a strict deletion observer at the exact collision; two observers erase different information.
- [S501c spectral faithfulness](https://github.com/eliottcassidy2000/each-problem/commit/8aa26741e32189119c2090f1da2d6495ca6faced) distinguishes full marked reconstruction from isomorphism-invariant spectra. Here we have an actual transposition, stronger than accidental equality of H.

This proves the particular HYP-1969 isomorphism/H plateau and corrects the stronger named-sign prediction. The latter truly freezes one gate later for n=18. It does not prove an unrestricted LRC inference from H, nor does it claim an H plateau for the whole time corridor away from the selected midpoint.
