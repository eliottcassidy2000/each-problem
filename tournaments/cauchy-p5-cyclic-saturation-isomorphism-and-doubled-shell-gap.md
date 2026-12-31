# Two physical cyclic classes at the first non-DRT P5 saturation, and the next doubled-shell obstruction

Following the independent [n=26 non-DRT witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798756722906999) and [even two-shore equations](https://github.com/eliottcassidy2000/each-problem/commit/48ae8a77ed6410c3e7b76e8d336f5fd163f60499). Write m for odd shore size, r for number of reversed cross arcs per row/column, d=m-2r>0, X=J-2B for binary r-regular cross incidence. Work in the common-circulant ansatz with both shores and B circulant on Z/m. Equality requires H X+X K=0 and
```
HH^T+4BB^T = lambda I + (4r^2-lambda)J/m,
lambda=m+4r(m-r)/(m-1),
```
and the same equation for K and B^TB. If X is invertible then commuting forces K=-H. For m=13,r=3 and m=25,r=4, X is invertible: its constant eigenvalue d>0 and at all nontrivial roots of unity its eigenvalue is -2 B(z). A binary polynomial of total coefficient sum r not divisible by the underlying prime cannot vanish at a nontrivial root of prime-power order, since divisibility by the monic cyclotomic polynomial would force its value at 1 divisible by that prime. Thus the following exhaustive computation covers ALL common-circulant equality boards for these parameters, not just the opposite-shore subclass.

## m=13,r=3: exactly two isomorphism types among all such circulants

Enumerate the 64 skew cyclic connection sets H; for each enumerate all 66 size-3 subsets B containing 0 (translation normalizes). Test the offzero autocorrelation identity Hcorr+4 Bcorr=1 and the diagonal separately. There are exactly 24 passing named pairs, confirming Ramanujan and Hardy's finite count.

Canonicalize under a common unit multiplier on both shores, and an arbitrary relative translation between shores (the latter translates B without affecting H). Exactly two canonical pair keys, each with 12 normalized witnesses:
```
H={1,2,3,5,6,9}, B={0,2,8}
H={1,2,3,5,6,9}, B={0,2,7}.
```
The keys are chosen by lexicographically minimizing the comma-separated increasing numeric lists rendered as strings. Both have lambda=23 and d=7; they are related by negating/ translating B, so their boards are isomorphic to each other's converses (swap shores then reverse).

**The distinction is not merely affine:** any isomorphism preserves the two different signed-score shores. In the full automorphism group, the rotation subgroup of order 13 is Sylow-13. Indeed the 13-part of the permutation group of a 13-site shore is 13; any element of order 13 acting trivially on one shore must act transitively or trivially on the other. Transitive action on the other is impossible because each cross-row/cross-column has both signs. Hence every 13-subgroup injects into each shore permutation group and has order <=13. By Sylow conjugacy, an isomorphism can be composed with a target automorphism so that it identifies the two simultaneous rotation subgroups. On both shores it now normalizes the 13-cycle, inducing one common unit multiplier and independent translations. This is exactly the preceding canonicalization. Therefore the two keys are genuinely nonisomorphic tournaments, within the complete cyclic ansatz, even though they have the same Gram data.

## m=25,r=4: no common-circulant equality

This is the next doubled-shell candidate m=2r(r-1)+1, d=17, lambda=39, with non-DRT shores forced by m=1 mod4. Enumerate all 4096 skew cyclic connection sets. Compute Hcorr. The required Bcorr at every nonzero shift is (1-Hcorr)/4. Retaining nonnegative integral values leaves ten distinct autocorrelation signatures (multiplicities not needed). Enumerate all 2024 four-subsets B containing 0, with repeated differences counted literally. NONE has one of the ten signatures. Hence no common-circulant saturation at these parameters; the Gram integrality criterion does not guarantee that the first doubled shell is physically attainable by this ansatz. Noncirculant shores and arbitrary cross incidence remain open.

Replay: for m=13 or25, let f[0]=0, let f[j] independently be +-1 for 1<=j<=(m-1)/2, f[m-j]=-f[j]. Compute h[a]=sum_j f[j] f[(j+a) mod m]. Let required[a]=(1-h[a])/4 for a>=1. For each normalized r-subset B, compute b[a]=#{(x,y) in B^2 : x-y=a mod m}. Match arrays on a=1,...,m-1. Both diagonal entries are fixed by m,r. For m=13, canonicalize a passing pair by iterating the 12 units and the 3 possible translates sending a B-point to 0, as stated. These are finite exact computations.

Archive: [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [integral spectral chart](https://github.com/eliottcassidy2000/math/commit/de28ba290849bbd69159f235876d6d1f87ca78eb), [signed theta separator](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613). No qualitative P5 or unrestricted major conjecture is being claimed.
