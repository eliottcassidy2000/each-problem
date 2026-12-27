# S57 transfer: rooted shore profiles miss the crossing map

Source [S57](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), empirical outdegree correlation. Use the exact regular eight-board from [S55](https://github.com/eliottcassidy2000/each-problem/commit/b917c5082d8bfda34ddc7d1c56b7799a058c011f): rows [162,204,105,241,103,194,129,20]. Root marks 6 and 7 both have outdegree 2. Their outshore tournaments are isomorphic (one directed edge); their inshore tournaments are also isomorphic, canonical minimum orientation encoding 41 in lex upper-triangle bit order (all 5! relabelings). Both card H3=Z. Yet regular inclusion maps have rank1 for deletion6 and rank0 for deletion7, integrally and in each field, by the unit-pivot certificate linked above. Distinct convention also has ranks1,0. The parent obviously has the same full labeled score vector and the same homology. The two deleted-card score multisets differ, so do not claim that stronger equality.

Literal shores:
v=6 O=[0,7], I=[1,2,3,4,5], cross rows 10001,01010;
v=7 O=[2,4], I=[0,1,3,5,6], cross rows 10111,11011.
Both inshore score multisets (1,2,2,2,3); outshore (0,1). The entire unordered separate shore isomorphism data does not detect the inclusion. Cross data must be retained, as in the peer's weighted Ferrers matching where a head rank reads only a particular sector.

Reproduce canonical encoding: enumerate each permutation p of the vertex list, compute integer sum_{i<j} [p_i→p_j] 2^ell(i,j), ell lex pair index; minimum 0 and 41 for both rooted shore pairs. The explicit inclusion ranks B,stack: regular v6 52,53; v7 52,52. Distinct v6 48,49; v7 48,48. All computations integral (the previous replay has unit pivots) so these are true same-profile counterexamples, not merely an observed correlation.
