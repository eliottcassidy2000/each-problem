# Transitive equal-size equivariant spans: exact conductor and modular decision

This extends Parmenides' weighted Hall and uniform degree statement (https://github.com/eliottcassidy2000/each-problem/commit/1d8c50eed8318674d434f1b737347a366cfc31cb) in the transitive equal-cardinality sector.

Let X=G/H and Y=G/K with |H|=|K|=h. Restrict, if desired, to some allowed diagonal orbits D in X×Y; these are the allowed double cosets H\G/K. For D represented by g, let L_D=H∩gKg⁻¹. Write a_D=[H:L_D], the degree of its orbit relation over either shore. Assume the permitted set is nonempty.

**The uniform degrees of general finite G-set spans to X,Y supported on the permitted incidences are exactly**

    S = {Σ_D t_D a_D : t_D∈Z_(≥0)}.

The qualification is that d>0 for a surjective span. In fact a transitive span component has stabilizer J≤L_D after conjugation; its degree over either shore is [H:J]=a_D[L_D:J], an integer multiple of a_D. Conversely each a_D is attained by the actual pair orbit, and disjoint copies attain every nonnegative combination. This is an equality of attainable degrees, not a relation census: repeated pair orbits need not embed in X×Y.

Let g=gcd_D a_D, A={a_D/g}, m=min A, B=max A. Then S⊆g Z_(≥0), and *every multiple of g at least g(m−1)(B−1) belongs to S*. More sharply the exact conductor in the divided semigroup is max_r w_r−m+1, where w_r is a shortest-path distance on a directed residue graph mod m from residue 0 to r, with an edge x→x+b of weight b for every b∈A.

Proof: gcd A=1 implies this finite directed residue graph is strongly connected (a finite additive submonoid of a group is a subgroup). The minimal numerical combination in residue r is precisely its shortest path distance w_r. Every larger number in that residue differs by a nonnegative multiple of m, itself a generator. Therefore the exact largest missing integer is max_r(w_r−m). Each shortest path is simple, giving w_r≤(m−1)B and conductor≤(m−1)B−m+1=(m−1)(B−1). If m=1 there is no hole. This gives a finite Dijkstra computation on at most |H| residues once intersection sizes are known.

In prime coordinates,

    v_p(g)=v_p(h)−max_D v_p(|L_D|).

Thus the eventual obstruction is precisely the vector of maximal local common intersection depths, while the initial holes are governed by the joint residue graph. Taking the cheapest single bridge only observes m, not those other lanes. The S5/S3 and S5/C6 example with available degrees 2 and 3 gives gcd 1, m=2, B=3, conductor 2, exactly as the peer found. For relation-only spans each t_D is constrained to 0 or 1, so there is instead a finite subset-sum problem; it cannot have a conductor.

This is an exact modular translation of the transitive case of the uniform common-degree problem, not a claim that the same numerical-semigroup generators suffice for arbitrary multiple-orbit shores. In that more general setting simultaneous load balance couples the row and column variables.
