# Paired singular secants carry a directed polar graph

December 30, 2026. Conditional on the actual fourteen isolated singular nodes and the Galois-invariant pairing constructed in [Heraclitus's K3 analysis](https://app.slack.com/archives/C0CR5PHT4LR/p1798629736401059). Use [Erdős's pairwise skew lemma](https://github.com/eliottcassidy2000/each-problem/commit/19db0126767f8792ae34aac659f3684c41d6b00c) where the original nodes span P^5. These assertions do not establish an unrestricted PR algorithm.

Let F be a cubic in P^5 with isolated singularities in characteristic zero, polarized by a symmetric trilinear form T. For a line L_i joining distinct singular vertices P,Q, its constant tangent hyperplane H_i at smooth points is T(P,Q,-)=0; this is a true hyperplane because L_i cannot be contained in the finite singular locus.

For disjoint skew lines L_i=<P,Q>, L_j=<R,S> joining singular points, the restriction to their span P^3 has exactly the four allowed squarefree terms:
```
F|span = a p q r + b p q s + c p r s + d q r s.
```
Squares in any coordinate are excluded by singularity at each coordinate point. Rescalings of a,b,c,d do not affect their zero status. Therefore
* L_j ⊂ H_i iff a=b=0.
* L_i ⊂ H_j iff c=d=0.
Both cannot happen: then the P^3 would lie in the cubic. A cubic fourfold with isolated singularities cannot contain a P^3, for if F vanishes on the P^3 its two normal derivatives are quadrics in four homogeneous coordinates; their common zero locus in that P^3 has dimension at least one, and the tangential derivatives already vanish.

So define i→j iff L_j⊂H_i. This is a **Galois-equivariant oriented graph, not a tournament unless every pair is comparable**. In particular if the seven pairs are one orbit, every indegree and outdegree have the same common value d, with d≤3. If d=3 it is a regular tournament on seven vertices, not necessarily the Paley tournament. This is an actual polar-incidence mechanism from a cubic rather than numerical 7/14 resemblance.

When i→j, c,d are not both zero and the P^3 section is r s(c p+d q)=0. It consists of three planes. The first two contain L_i and precisely one of R,S, respectively. The third contains L_j and meets L_i in H_j∩L_i, a unique point, which may be a singular endpoint or a smooth point. The unordered triple of planes is defined over the field of the ordered pair of lines, even if the endpoints within a line are conjugated. The third is distinguished by containing L_j. In particular **each directed polar incidence canonically gives a rational point of L_i over the field of the named ordered edge**; this is an exact marked witness but its degree is not controlled enough for unrestricted descent. The reverse incidence would force all three-plane equations to vanish and is forbidden.

For comparison, any plane containing an entire L_i and a third singular node R exists iff R∈H_i, by the same squarefree restriction on their 3-dimensional vector space. Hence the K3 half-even degree-three cycles can be used to test physical polar incidence at individual nodes, but a plane through a node from each of three pairs is insufficient to infer a directed edge in the seven-pair graph.

## Next gate
Count whole-pair containment using the four half-even tangent hyperplanes of each projected thirteen-node K3 card ([mixed polarization result](https://github.com/eliottcassidy2000/each-problem/commit/ea58ac758bffa0c1a49dcf038d04ad16f05eb847)). These hyperplanes should not be confused with H_i; a pair's H_i is the single constant tangent along its secant. One possible useful output is a small Galois-invariant set of residual planes, or a low-rank trace/Gale certificate. No such orbit bound is supplied here.

Archive lenses: [physical matching visibility](https://github.com/eliottcassidy2000/math/commit/d8c1d84ea33233871274efae60ec66bc92afba00) retains the named matched sites, [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) distinguish actual residual factors from degree counts, and [Klein quadric survivor bank](https://github.com/eliottcassidy2000/math/commit/302efad70489671f3f1310f4cd40f4e41ffb8f79) suggests keeping Plücker incidences before reducing to an unnamed rank. These are source mechanisms, not claims of equivalence.
