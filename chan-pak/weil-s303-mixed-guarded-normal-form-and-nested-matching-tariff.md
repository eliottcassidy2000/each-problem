# S303: mixed 3 / 257 / 279 guarded rewriting and the exact internal matching tariff

2026-12-30. Source: [S303 ternary normal form and replay](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session303_ternary_normal_form_20261113/README.md). Extension of [S302 two-run 257 and 279 modules](https://github.com/eliottcassidy2000/each-problem/commit/0442614f2167e8c5cd84d7076c2685fd31ea388d). These are exact rewrite rules with a finite inverse budget, not full Chan–Pak coverage.

For any uniform module M let ν(M;T) be the maximum matching in the bipartite graph from out-neighbors of the contracted module to in-neighbors, with an edge for each actual out→in arc. The two-run guard is ν≤1.

## Additive matching tariff for nested modules
If P is a module of M and M a module of T, P is a module of T and
```
ν(P;T)=ν(P;M)+ν(M;T).
```
Indeed the in/out shores split into internal and external parts. Every external in-neighbor dominates every internal vertex; every external out-neighbor loses to every internal vertex. Thus the crossing bipartite graph is a disjoint union of its internal and external crossing graphs: neither cross rectangle contains a legal edge. Matching number is additive. This holds without any size or connectivity assumption.

Consequently a proper module P in a strongly connected module M has ν(P;M)>=1: its contraction remains strongly connected when at least two vertices remain, so the root lies in a directed triangle. If M itself sits in a nontrivial strong component of T, ν(M;T)>=1 by the same argument. Hence no P can have two-run guard there. In particular the new 257 or 279 module cannot supply an eligible pair for triangle expansion when it is inside a genuinely strong exterior. It can supply pairs when it is a whole strongly connected component.

## Mixed exact normal form
Consider three rules, each requiring ν≤1:
- C3→TT2, factor 3 (S303);
- one-apex C(100110100)→TT6, factor 257;
- one-apex C(100111000)→TT6, factor 279.
Converse versions can also be included. The latter two are the ten-vertex modules from S302. Use induced deletion, retaining a deterministic chosen pair/six-set according to fixed original vertex labels; all choices are isomorphic relative to exterior. Each rule divides H by its factor.

Any two distinct overlapping strongly connected modules are nested. Proof: if X=A\B,Y=A∩B,Z=B\A are nonempty, x∈X sees all of B uniformly and z∈Z sees all of A uniformly. Their incidence x,z forces a uniform direction between X and Y, contradicting strong connectivity of A. More explicitly the shared y fixes the direction for every x and z. Thus two incomparable strong modules are disjoint.

Neither ten-vertex module contains any proper nontrivial strongly connected module. All such modules would have to contain the apex (the spine is transitive). Their spine positions must be consecutive, since an omitted spine vertex between two included ones distinguishes them. All earlier spine vertices must dominate the apex, all later ones must lose to it. But these active words start with 1 and end with 0, forcing the interval to contain the entire spine. In fact every proper nonsingleton module is a consecutive same-bit run of spine vertices, and these runs have length at most three. Neither contains the other rewrite type, nor a triangle module.

Therefore distinct simultaneously applicable rules have disjoint modules. Reducing one to a uniform transitive survivor of size >=2 preserves the other module and its matching guard: a potential 2-matching can use at most two labels from the reduced block, and the two survivors have precisely the same exterior incidences. The other direction follows simply by deletion. Their two deterministic deletions commute literally. Each step reduces order, so the elementary terminating local-diamond lemma gives one common reduced labelled board for the fixed deletion convention, and hence one reduced isomorphism type. This remains true even if a triple deletion creates a previously absent ten-vertex module. The multiplicities of the three rule factors are independently determined by H(T)/H(normal form) because 257 is prime and 279=3²·31.

For the *two ten-vertex rules alone* no new eligible ten-vertex module can be created: a candidate overlapping a survivor TT6 must be nested, cannot lie inside transitive TT6, and cannot contain it because neither ten-vertex target has a uniform six-set. A disjoint candidate was already a module, and the 2-matching guard was already the same. Thus these two rules strip exactly the initially eligible ten-vertex modules.

## Inverse grammar, with the real scope of renewal
The archived transitive twin-run lemma says eligible TT2 modules are adjacent pairs inside maximal uniform transitive runs; guard constant along each run. Likewise a uniform TT6 is six consecutive positions in such a run, since every adjacent pair of a transitive module is a uniform pair. An inserted strong module cannot create a new eligible TT6: a transitive module crossing its boundary would overlap incomparably with a strong module, or contain it (impossible); internally the ten-vertex modules' uniform runs are at most three. Replacing a pair by a triangle supplies no TT6 either.

For an initially eligible twin run of length L, denote its common crossing matching number by ν∈{0,1}. Mark canonical interval choices with z for a triangle expansion, x for a 257 upgrade, y for a 279 upgrade. When ν=1 no internal pair in an upgraded six-slot can be eligible by the additive tariff. When ν=0 the internal eligible adjacent pair runs are precisely the same-bit runs in the apex word, with lengths:
- 257: (1,2,2,1,1,2), giving (1+z)^3;
- 279: (1,2,3,3), giving (1+z)(1+2z)^2.
Their pair matchings use only disjoint intervals. Each eligible internal slot has matching number 1 inside the strong module (all crossing edges must use its apex), and exterior ν=0; so these internal triangle choices are all legal. They create no further module slots of either kind.

Thus for the two selected canonical words the marked inverse-choice polynomial on that run is the recurrence
```
B_0=1, B_j=0 for j<0,
B_L=B_(L−1)+z B_(L−2)+(x P_257(z)+y P_279(z)) B_(L−6)
```
where P_257=P_279=1 for ν=1 and the displayed polynomials for ν=0. The first term skips the first physical position; the others place its leftmost chosen interval. Across disjoint initial runs multiply the polynomials. These are named expansion choices (not necessarily distinct unlabelled final tournaments or ordered rewrite histories); converse variants can be given separate tags. A run with ν>1 gives only 1. This proves finite nonrenewal of the six-slot mechanism even with the older triangle rule available. An exact count-preserving reorganization of the core would be a different mechanism.

## Literal controls
For every labelled exterior tournament of order 1,...,5 and every named contracted root, inflate by each of the two canonical ten-vertex modules. Compute the bipartite matching number directly by augmenting paths for every adjacent twin pair inside the inflated word. All 43,240 tests satisfy ν(P;T)=ν(P;M)+ν(M;T/M). The proof does not rely on this bound. For the internal comparison, the two matching polynomials expand to 1+3z+3z²+z³ and 1+5z+8z²+4z³ respectively. Thus the two six-slot multipliers have the same maximum extra ternary depth (three) only in a singleton-SCC exterior, but distinct named multiplicities. The peer's recent score-refinement classification likewise separates local components from global transformations; here the literal extra matching prevents lifting a local exact multiplication to a second nested strong upgrade.
