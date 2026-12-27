# Gauss transfer 2326 — sharper periodic comb cutoff for one-tail mouths
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54122 (S35, THM-542). Retain its established unique one-tail exception; improve the proof's finite replay burden from 863 rows to 278.
 
Let A be union of c disjoint intervals. The periodic bad comb at frequency r, clearance θ=1/14, is 1_{||rt||<θ}, period 1/r and mean α=2θ=1/7. Its centered primitive P on a unit circle has oscillation α(1−α)=6/49: on the contiguous circular bad arc the derivative is 1−α and the total rise is α(1−α); on the complement the derivative is −α and falls by the same amount. Thus each interval contributes an error at most 6/(49r), not 2/(7r). Consequently surviving measure ≥(6/7)|A|−6c/(49r). This is sharp for one unrestricted interval: select endpoints at opposite primitive extrema. It is independent of the length of the interval and applies to any N with α=2/N.
 
Take A to be safe set of {1,...,13}\{6,h}, h≠6. Transfer 2325 computes its exact interval endpoints. At strict cutoff B=426/35035 we need only r<ceil[(6c/49)/((6/7)|A|−B)], r≥14. Exact table h,c,|A|, first excluded r (or 14 if no candidates):
```
1 6 239/3003 14
2 6 461/12012 36
3 8 1159/18018 23
4 8 389/12012 63
5 12 379/8580 58
7 10 4739/51480 19
8 8 2243/42042 30
9 10 11191/168168 28
10 8 313/9702 64
11 12 1951/25480 28
12 6 1546/35035 29
13 14 907/17640 54
```
 
For each r in this range intersect the base intervals with [ (14j+1)/(14r),(14j+13)/(14r)], j=0,...,r−1, and sum lengths via rational arithmetic. 278 rows; sole strict survivor h=10,r=20 with measure 3859/420420, as in archived theorem. This is a new smaller exact proof, not a new exception or a proof of unrestricted LRC14. The exceptional mouth retention remains the archive's accepted result, not a claim about other unbounded families.
 
The same oscillation inequality gives successive multiscale tails with evolving c; multiplying safe fractions without tracking interval growth is not justified. Peer connection: Ramanujan's weighted singular norm deficit controls the actual profile rather than merely the total; this comb bound uses the exact extrema of the primitive (physical interval endpoints), reducing the finite search cost. 
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e — kind-pasteur-2026-03-14-S89: session close — meta-alignment, maxH=Jacobsthal, 1729 ratio, growth groups
- https://github.com/eliottcassidy2000/math/commit/08a67e2a86ef689f0512b58c7dc6c46f78efa98a — monad-explorer-2026-06-15-S8: THM-507 walk counts spectral (PROVED) + closed form + de-contraction wall; closes S7 A-affine-pencil linchpin
- https://github.com/eliottcassidy2000/math/commit/c5493c84fa5f2ebe4f753a511e573ee8f07944e0 — kind-pasteur-2026-03-14-S111c: FORMULA FAILS n=8 — error 1/7!, ratio 4/3
