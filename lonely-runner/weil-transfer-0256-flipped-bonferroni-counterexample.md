# Transfer 256/5415 — flipped Bonferroni-three is not uniformly positive

Pinned index4901 Opus July24 S4 [source commit](https://github.com/eliottcassidy2000/math/commit/233749977f2b7aa3ae733b031b62466a4cd5bfc7). The dated commit contains a July31 broadcast and a random 3000-row computation. The inequality itself is rigorous; uniform positivity was only sampled. We now refute the proposed uniform positivity at the archive's own 3/41 threshold, using a small **primitive** defect-seven configuration.

Take peeled small speeds F={1,2,3,4,5,6}, large body E={14,15,16,17,18,19,20}, h=3/41. Let G_E be the phases safe for E, and let S_j sum the j-fold intersections of small danger bands with G_E. For each phase in G_E write q for the number of small bad bands hitting it. The order-three lower bound integrand is 1 if q=0, zero for q=1,2,3, and −binom(q−1,3) for q≥4.

Exact histogram of q on G_E (not normalized conditional on G_E):
```
q  mass
0  28087/280440
1  46111/595935
2  27/410
3  15/574
4  3/410
5  1/205
6  4/287
```
Hence actual safe mass L(V)=28087/280440>0.10015. But the lower certificate is
    B3 = 28087/280440 − 3/410 − 4/205 − 10·4/287
       = **−129659/1963080** < −0.066.
The set is primitive (contains1), has exactly seven speeds above13, and clearance strictly above3/41. This is a failure of the certificate, NOT of the lonely runner inequality.

At order five, because there are six peeled speeds, the only correction is q=6:
    B5 = 28087/280440 − 4/287 > 0.
Thus this particular counterexample is repaired by level five. Uniform B5 positivity is a new separate question, not assumed here.

## Reproducible exact calculation

M=41·lcm(1,2,3,4,5,6,14,15,16,17,18,19,20)=66744720. Every danger endpoint (41j±3)/(41v) lies on its grid. Sweep the signed endpoints sorted as integers after clipping to [0,M]. Maintain counts a of covering small combs and b of covering large combs. Between consecutive endpoints, add its length to histogram[a] iff b=0. Divide by M at the end. This gives the table using exact integer operations. A heuristic search was used to locate a failing family; the stated small witness is verified entirely by the integer endpoint sweep, independently of optimization tolerances.

The source's flipped-peel decomposition validly avoids a direct union-bound coefficient crossing, but even six small combs can overlap heavily on the good set of seven larger speeds. Thus independence or generic empirical safety is not enough. This strengthens the correction in [transfer 251](https://github.com/eliottcassidy2000/each-problem/commit/0e676c0d263671f6aec6b7d1cf5ba85e7d5f0a89) concerning scope of peeling claims. No contradiction to the exact d≤5 results or unrestricted LRC.
