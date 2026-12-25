# The 3–3 packing deficit is exactly a rooted carousel defect

Transfer 380; [KPS S59](https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783) computed Paley versus interval disjoint triangle-pair excess. The identity extends to every regular tournament, not just circulants.

Let T be regular on n=2m+1, C the carousel, and D_v the total number of directed triangles inside the outshore and the inshore of v. Let t_uv be the number of directed triangles containing the arc between u,v. Let o_i count unordered distinct triangle pairs sharing i vertices, and d_2 the number of disjoint pairs. Each vertex lies on t=m(m+1)/2 directed triangles, by summing outdegrees from its outshore to its inshore. Hence c3 fixed, and o1+2o2=Σ_v C(t,2) fixed. Consequently d_2−o2 constant. Also o2=Σ_{arcs} C(t_uv,2).

At root v, for u in its outshore, t_uv=m−d^+_(outshore)(u), and for u in its inshore, t_uv=1+d^+_(inshore)(u)=m−d^-_(inshore)(u). For a shore of size m, its local score sum is fixed, so Σ C(m−d_i,2) differs from Σ C(d_i,2) by a constant. The latter is C(m,3) minus the shore's directed triangles. The carousel has both shores transitive. Therefore

    Σ_(u≠v) [C(t^C_uv,2)−C(t^T_uv,2)] = D_v,

where the carousel sum is independent of its chosen root. Summing over roots, each arc counted twice, gives the exact identity

    d_2(C)−d_2(T) = o2(C)−o2(T) = (1/2) Σ_v D_v.

This also equals half the total number of named vertex/monochromatic-shore triangle incidences. Thus the carousel maximizes the pair packing count of directed triangles among all regular boards. Equality is exactly zero rooted deficits, i.e. locally transitive regular boards; the rooted repair theorem [d672b44](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) already identifies those with the carousel. Combined with that bound, even one root gives an edit upper bound in terms of this global pair deficit. The proof does not maximize all odd-cycle packs.

For Paley p≡3 mod4 every arc has (p+1)/4 triangle co-occurrences. Substituting the interval arc multiplicities 1,2,…,m (each appearing p times) into the sum of binomial moments yields p(p−1)(p+1)(p−3)/192, the archived expression. For p=7,11,19 the gaps 7,55,570 are reproduced. This directly explains the exact [weighted shell cancellation](https://github.com/eliottcassidy2000/each-problem/commit/f1078797be015ba221e1a772a4cc19345d60ddb3): the paired 3+3 gain is balanced by the c5 deficit at fugacity2, not the total α2 advantage.
