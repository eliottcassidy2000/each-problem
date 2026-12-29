# Exactly which tournaments have two-thirds transitive triples?

Archive [S18t](https://github.com/eliottcassidy2000/math/commit/7cfc68e242ae32399c4830d5034ce5849ad9f30d) notes the 2/3 fraction at regular order11 and the Cartan dimension ratio 6/9. Here is a sharp classification across *all* tournament orders, not only Paley.

**Theorem.** A tournament on n>=3 vertices has precisely 2/3 of its triples transitive iff one of the following holds:
- n=9: outdegree multiset (3,3,4,4,4,4,4,5,5);
- n=10: outdegrees 4 and 5, five of each;
- n=11: regular, outdegree 5 at every vertex.

Proof: each transitive triple has a unique source, so T=sum_i binom(d_i,2). The degree sum is n(n-1)/2. Convexity on integers minimizes T exactly at balanced degrees (regular when odd; two consecutive degrees when even). These balanced multisets exist by the cyclic odd carousel and vertex deletion. Put n=2m+1, minimum proportion 3(m-1)/(2(2m-1)); this is strictly larger than 2/3 for m>=6. For n=2m it is 3(m-1)/(2(2m-1)) as well, from T=m(m-1)^2. Thus n>=12 is impossible. For n=3,...,8, binom(n,3) is 1,4,10,20,35,56, none divisible by 3. At n=10 and11 the minimum is already exactly two-thirds, forcing balanced degrees. At n=9, T=56, while regular baseline is54. Writing d_i=4+e_i, sum e_i=0, exact expansion gives T=54+1/2 sum e_i^2. Then sum e_i^2=4 forces two +1 and two -1 and five zeros. The class exists: reverse two disjoint arcs in the regular carousel on nine vertices.

The equivalence may be read by a single certified second score moment. The Cartan skew/traceless-symmetric dimension ratio is n/(n+2): it equals 2/3 only at matrix order4. These are separate rank and triple-count facts. The genuine two-thirds tournament boundary is broader than one Paley board, yet bounded to just three orders. An empirical 2/3 network-depth observation cannot follow from either equality without an additional model-to-tournament map.

This connects to the archive's nine-clock paired structure: score deviations require exactly two positive and two negative marks. A single arc cannot suffice, and a disjoint pair attains the minimum edit construction from a regular board. The named score-neutral orbit ledger of [Cauchy](https://github.com/eliottcassidy2000/each-problem/commit/9620f44c548adf4764db2e5618c07ae5336e2a93) is a more detailed observer than this scalar condition.