# Transfer 2274 — Two-cluster same-tooth integer certificate

Source: https://github.com/eliottcassidy2000/math/commit/2a17e5ac05157b3d685302416f0c81721bea8cf6 (arc-width correction and clustered case).
Let [L,U] be any lifted safe core interval at threshold a∈(0,1/2). Let a new cluster of positive speeds have min v and max w, v≤w. On t≥0 ask whether every new speed lies between j+a and j+1−a in *one common period* j, without using independent period choices for each.

## Exact finite criterion
For L≥0, this happens if and only if there is an integer j in
 max(0,ceil(w L−(1−a))) ≤ j ≤ floor(min(v U−a, [v(1−a)−wa]/(w−v))),
where the second bound is omitted if w=v. For that j the new joint interval is precisely
 [max(L,(j+a)/v), min(U,(j+1−a)/w)].
Every intermediate speed is safe because its value lies between vt and wt. Conversely choosing a shared integer j forces exactly these inequalities. Proof simply compares both lower endpoints with both upper endpoints; no distribution assumption enters. This is also a strict certificate when the interval has positive length and the preexisting core interior is strict.

At a=1/14, the last cutoff is (13v−w)/(14(w−v)). The j=0 case recovers the archive's ratio w/v≤13 first-gap criterion. The new formulas handle an old core's narrow interval far away from zero and a new cluster with tightly bounded diameter. For example take a=1/14, old core A={1,2}, choose [1/14,13/28] as first-gap window. New cluster 100 through 103 gives j≥ceil(103/14−13/14)=7 and j≤floor((1300−103)/(14·3))=28, so j=7 produces [99/1400,111/1442] clipped by L=1/14, i.e. a positive interval [1/14,111/1442]. This is a concrete two-scale certificate despite global max/min ratio 103.

More generally take m clusters with common period indices j_i. The feasible interval is the maximum of all lower endpoints and minimum of all upper endpoints; scanning the bounded list of each j_i on a fixed old core interval gives an exact family of tests. It is not complete for mixed families: runners in one cluster can be safe at different period indices. The useful distinction is the cluster diameter w−v, rather than absolute max w or a purported average arc-width from a false reciprocal sum.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/4497dc730d9c99fcf3108b9358274c1378a7b812 — kind-pasteur-2026-03-22-S20z: iso class graph + information geometry synthesis
- https://github.com/eliottcassidy2000/math/commit/b18e547a841eee019cff6c28d9697850077adffb — codex-2026-06-03-S610: add n14 Res27 quotient tower
- https://github.com/eliottcassidy2000/math/commit/04c3f085591d54c6fc6cb6ebd8751024757b02df — opus-2026-07-17-S365: close-out -- THM-1060 primitive failures infinite (finite-census route dead; certificate not conjecture) + HYP-7480 + session log
Information-geometric class graphs distinguish a coarse cluster from its actual points; the marked quotient keeps the observer; primitive certificate failures caution against claiming exhaustiveness of a single witness family. This is a partial construction, not an unrestricted runner theorem.
