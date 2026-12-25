# Coupling the two Walsh tilts on named edges; one signed seam

The [word grammar](https://github.com/eliottcassidy2000/each-problem/commit/16909b1edd4e1dbfe33c8393fc035fc6aefa2852) and [named containment law](https://github.com/eliottcassidy2000/each-problem/commit/2ebea249addf586cfdcd9d2eb3026ad5eb615955) describe the marginals. Here the two tilts are coupled on a common named vertex set, and an explicit signed local bias survives.

## An exact merge kernel

Fix k,g and n=2k+g. At count c choose a uniform composition of k into c parts and an independent uniform permutation of all n names. The initial 2k+c entries split into ordered paths of odd vertex sizes 2L_i+1; leave the rest as an ordered isolated tail. Forgetting block order and direction gives uniform physical support: every support has 2^c c! (g−c)! preimages. This count is independent of its shape.

If c≥2, choose a uniform composition separator. Write the incident blocks as P ending in (u,v) and Q beginning at a. Move v to the isolated tail and join the shortened P to Q by the edge {u,a}. Insert v into a uniform slot of the new isolated tail. The composition loses the chosen separator, so is uniform at count c−1 (every smaller separator set admits the same number of additions). For each choice of old composition, cut and insertion slot, the new vertex permutation is a deterministic permutation of positions applied to a uniform permutation, hence remains uniform and independent of the smaller composition. This makes the merge an exact kernel between conditional named-support laws. It deletes {u,v} and adds {u,a}, with all other named edges unchanged.

The ratio of the c-marginals under energy and uniform support is a constant times 4^c, so they can be monotonically coupled with C_energy≥C_uniform. They may also be maximally coupled simultaneously: remove the common pointwise minimum of the masses and put it on the diagonal; the residual larger-tilt law lies above the residual smaller-tilt law by the single crossing. Sample the energy support conditionally and merge exactly C_energy−C_uniform times. This realizes the optimal equality probability on actual supports and gives the pointwise bound
```
|F_energy symmetric_difference F_uniform| ≤ 2(C_energy−C_uniform).
```
In the critical window g²/k→s finite (on the g≤k side), the expected upper bound tends to 3s by the [exact mean estimates](https://github.com/eliottcassidy2000/each-problem/commit/7ae6fe341bddf0038211d6642c9705374b24eb1d). This is not a lower bound on edit distance.

## Signed seam, exact

For any fixed tournament skew sign matrix A, let sigma(F) be the product of signs along its oriented path blocks; even length makes it independent of the chosen directions. Along a named merge it changes by the multiplicative factor A[u,a] A[u,v]. Condition on the output ordered oriented paths, the erased cut position in the merged path, and the output isolated **set** I, not the insertion slot. The moved vertex v is then uniform on I, because every slot gives the same number of inverse old presentations. The exact conditional signed input mean is
```
sigma(output) * A[u,a] * sum_(v in I) A[u,v] / |I|.
```
So a balanced isolated shore at the named tail u annihilates the input signed mean even though output sigma has absolute value one. Conversely an all-one-way shore gives no cancellation in this local average. This is a first orientation register above unsigned containment. It does not factorize over successive merges; the same named vertex may reappear in the varying isolated sets. The one-step sign identity was replayed on all 40,320 permutations of an eight-vertex test board, merging two two-edge paths.

## Transfer records

- Index 560, [S90ck](https://github.com/eliottcassidy2000/math/commit/14af22863de1bee480bf36dc011b1c5238adae25): Fano incidence distinguishes a named edge from an arbitrary pair of arc choices. The merge likewise exchanges two edges at one fixed vertex, not two arbitrary arcs.
- Index 561, [S90cl](https://github.com/eliottcassidy2000/math/commit/fb733f8a9895165481b3f06dc2cf14ea24f2e0cb): the Petersen Kneser model encodes disjointness of literal two-sets. Here edge overlap is measured on the literal support, not on half-length lists. No complexity or prime-generation claims are used.
- Index 562, S90cm: pinned commit f33e977d18e252bfa3310e82eec501a3124f2e01 changes only session metadata, so no mathematical assertion is attributed to it. The independent third source is [S315 four-axis crosshair residuals](https://github.com/eliottcassidy2000/math/commit/37c309802bdddaef70516e3db432d1b5389f7285), a separate instance of keeping the named local residual after the large background cancels.
