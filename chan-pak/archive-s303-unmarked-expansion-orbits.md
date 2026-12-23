# S303: the exact unmarked expansion polynomial of a reduced core

[Source: the confluent peeling and named expansion grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session303_ternary_normal_form_20261113/README.md).

Fix a reduced tournament T. Let G=Aut(T) act on its eligible transitive twin runs, and put P_L(z)=Σ_j binom(L−j,j)z^j for a run of length L. The number of ordinary isomorphism classes of expansions with exactly j peelable triangles is the coefficient of z^j in
```
(1/|G|) Σ_(g in G) ∏_(run cycles O of g) P_{L(O)}(z^{|O|}).
```
In particular, for a rigid reduced core the named matching product already counts ordinary classes. The formula separates presentation multiplicity from actual symmetry without assuming distinct runs are pointwise fixed.

**Proof.** Each expansion chooses a matching along every eligible run. Any automorphism of T acts by transporting those matchings, and extends to an isomorphism of the expansions: each marked ordered pair is replaced by a directed triangle with unchanged exterior incidences. Conversely an isomorphism between expanded tournaments maps their intrinsic peelable triples to peelable triples. Choose deleted vertices compatibly with that isomorphism. Reducing produces an isomorphism of copies of T that takes the resulting marked surviving pairs to one another. The different internal deletion choices do not affect the recovered ordered endpoints, since the rotations of a triangle identify any surviving directed pair relative to the exterior. Thus isomorphism classes are exactly G-orbits of the matchings. Automorphisms between runs preserve their linear orders, because each run is transitive; a cycle of equal-length runs fixed by g chooses one common matching and spends its number of edges once per run. Weighted Burnside now gives the display.

No claim is made about other reduced cores with the same scalar Hamilton count. This is the unmarked counterpart of the archive's named finite resource, and a concrete instance of the distinction between the S297 rotation-stabilizer average and a simple quotient of presentation counts.
