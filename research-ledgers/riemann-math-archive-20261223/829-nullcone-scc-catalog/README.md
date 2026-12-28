# Transfer 829 — exact SCC catalogue, blue symmetry and nilpotent-defect generating functions

Source: kind-pasteur:2026-07-20:S128c133, [THM-1830 pinned](https://github.com/eliottcassidy2000/math/blob/7915e6c1c5b0c8796283e5329cad6c2fa5df029b/01-canon/theorems/THM-1830-unstable-non-transitive-tournaments-characterized.md), the two construct/structure scripts and their accompanying output. The one-triangle atom classification is accurate for n=7,8 only, not n≤12: a strong four-site atom already fits at n=9. Paley-7 is GIT-stable, not strictly semistable, because its multiplicity 3 is less than 7/2. Strong SCCs can themselves have zero eigenvalues beginning at order six. The [sharp spectral triangle budget and strong exclusion through 16](https://github.com/eliottcassidy2000/each-problem/commit/0e92eaea6156dde7896281e196e28eb83d91db35) and [all-order zero criterion](https://github.com/eliottcassidy2000/each-problem/commit/8892d8401ee999d3feb639f79e5623c09cbd992f) permit a stronger exact correction and a finite-residual catalogue.

## A finite catalogue at every fixed nonzero spectral degree

Define r(T) to be the algebraic multiplicity of all nonzero eigenvalues of the adjacency matrix of T, equivalently n−ord_0 P_A. This is not the matrix rank. The unstable condition is exactly 2r(T)<n. Strong components form a unique linearly ordered word of tournaments and their characteristic polynomials multiply, so both order and r add over the word. Automorphisms preserve each component (the quotient is a linear order), hence their orders multiply.

For each nontrivial strongly connected component of order s and residual r, prior transfer 828 proves c3≤(r³−r)/24 and c3≥s−2. Thus
s≤2+floor((r³−r)/24).
In particular **the strong SCC catalogue for bounded r is finite independently of the ambient tournament order**. This establishes a finite exact enumeration scheme for any fixed residual, not merely a sampled classification. Every nontrivial SCC has r≥3; a singleton has r=0.

Let C(x,y) be the formal sum of x^s y^r over nontrivial strong isomorphism types; let C_b be the corresponding sum restricted to self-converse types. Then
A(x,y)=1/(1−x−C(x,y)),
B(x,y)=(1+x+C_b(x,y))/(1−x²−C(x²,y²)).
Here A counts all isomorphism classes, B self-converse ('blue') classes. The second identity follows because converse reverses the SCC word and replaces each component by its own converse: choose an arbitrary left half, its forced right half, and optionally a central singleton or blue strong core. Multiplicative marks for |Aut| extend this over the corresponding monoid; paired SCC marks square. A weighted ordinary version replaces each strong coefficient 1 by 1/|Aut| and obtains labeled counts after multiplying coefficients by n!. On the blue side the half-word weights are 1/|Aut|² and the optional center has weight 1/|Aut|, giving labeled self-converse counts. Thus this does not count only the named anti-involutions.

At fixed residual R the coefficient
[y^R]A = Σ_{j=0}^{floor(R/3)} [y^R]C(x,y)^j/(1−x)^(j+1)
is rational with polynomial numerator and denominator dividing (1−x)^(floor(R/3)+1). Consequently the number of isomorphism classes at exact R is eventually a polynomial in n of degree at most floor(R/3); when R=3j, the leading term comes uniquely from j directed triangles and is binom(n−2j,j) at the top component count. The blue analogue is eventually a quasi-polynomial of period at most two and degree at most floor(R/6) (each pair of nontrivial cores consumes at least six residual units, central core consumes some but no free pair slots). This is a fixed-R law, not an A000568 asymptotic. It is also not a claim all strongly connected tournaments have m=0.

## Complete nontrivial strong catalogue through residual six

Each table row gives (order s, residual r, automorphism order): number of types / number blue.

|s|r|Aut|Types|Blue|
|---:|---:|---:|---:|---:|
|3|3|3|1|1|
|4|4|1|1|1|
|5|5|1|4|4|
|5|5|3|1|1|
|5|5|5|1|1|
|6|5|1|1|1|
|6|6|1|28|6|
|6|6|3|6|2|
|7|6|1|14|2|
|8|6|1|7|1|
|9|6|1|4|0|

No additional types exist at r≤6. In particular the unique strong six-site residual-five type has P_A=x(x^5−4x²−3x−2), canonical integer mask 8706 in the ascending-score order with bit k for the kth lexicographic pair (i,j), i<j, set iff i→j. It is blue and rigid. It supplies an actual non-singleton nilpotent block, refuting the assertion that zero multiplicity always equals singleton count.

### Complete census method

For s≤7 generate every unlabeled tournament recursively from the previous representatives with every possible binary contact pattern to a fresh vertex. Canonicalize by sorting scores then minimizing the adjacency bit mask over all permutations inside equal-score classes. This is exact: any isomorphism preserves outdegrees and therefore acts within those sorted classes; conversely equal masks give an isomorphism. Count |Aut| by testing every permutation within these equal-score groups. Converse is canonicalized identically. The class counts at s=1..7 are 1,1,2,4,12,56,456. Select strong boards by checking reachability in both directions from vertex zero; compute integer characteristic polynomial and its last nonzero coefficient index r.

For s≥8 and r≤6, the order bound gives s≤10 and c3≤8. This reduces the search to genuinely small cut profiles. Use a transitive baseline where each higher-index site beats each lower one in sorted score order. If d*=(1,1,2,…,s−3,s−2,s−2) is the strong minimum-triangle score vector, put e_j=δ_j−1≥0 and e_0=e_s=0, with δ_j the forward cut count. The summation-by-parts formula of transfer 828 gives Σ_{j=2}^{s−2} e_j≤2(8−(s−2)) and monotonicity gives e_2≥2e_1, e_(s−2)≥2e_(s−1). Enumerate these finite nonnegative profiles, retaining precisely sorted d_i=d*_i+e_i−e_(i−1) with Σ(d*_i²−d_i²)≤2(8−(s−2)). For each, sweep all simple reversed-edge interval sets covering cut j exactly δ_j (the bijective enumeration in transfer 828). Canonicalize and test as above. Completeness follows from the spectral cap and the exact profile identity; no random sampling is used.

The larger core banks have:
|s|allowed score profiles|ordered candidate boards|canonical types before spectral filter|
|---:|---:|---:|---:|
|8|9|1284|121|
|9|6|1248|116|
|10|1|256|64|

All boards remaining after canonicalization were strong (as expected since a reducible tournament in score order has a zero prefix cut). Exactly seven of the s=8 types and four of the s=9 types have r=6; none at s=10. All are rigid. For reproducibility their canonical masks at s=8 are 17039364 (blue), 71319554, 17825796, 16777732, 105398274, 67641346, 67633921; at s=9 they are 18257805316, 4299194370, 6509625346, 17314088449 (all nonblue). This lists the actual representatives, rather than inferring the residual from the number of vertices. The census uses exact integer char polys (no numerical-root clustering).

## Repaired unstable counts, including automorphism and converse marks

Here count nontransitive unstable tournaments only (add one ordinary/blue class and n! labeled boards for the transitive tournament). The full catalogue is sufficient through ambient order 14 because 2r<n gives r≤6.

|n|iso classes|blue classes|labeled|labeled blue|
|---:|---:|---:|---:|---:|
|7|5|1|8400|1680|
|8|6|0|80640|0|
|9|13|1|3024000|120960|
|10|15|1|35078400|3628800|
|11|65|7|1945278720|194261760|
|12|74|2|26632488960|958003200|
|13|551|13|2904697635840|45526440960|
|14|628|16|46146375475200|891155865600|

Explanation: when n≤12, a word of residual <n/2 contains exactly one nontrivial core (unless transitive), so each permitted s-site core has n−s+1 positions; it is blue in exactly one position iff the core is blue and n−s is even. At n=13,14 the second possibility is exactly two triangle cores, giving binom(n−4,2) positions, (n−4)//2 blue classes and automorphism order 9. For example the n=13 ordinary automorphism histogram by order (1,3,5,9) is (438,68,9,36); the blue histogram is (6,2,1,4). At n=14 the ordinary histogram is (497,76,10,45) and blue (9,2,0,5). This fully resolves the source's proposed broadening through r=6. It does not rely on the still-open strong-instability question: the finite catalogue itself includes all small-residual strong components.

## Archive connections
- [Automorphism-refined SCC series inverse](https://github.com/eliottcassidy2000/abstract-structures/commit/6ac10483d30f5aa880fba561f117fbcf5d15bdb5): same marked sequence and half-word mechanism; switching from multiplicative Hamilton values to additive nonzero spectral degree yields a finite catalogue and eventual polynomiality.
- [Weil 456–460: minimal-outdegree cores and mixed-word Jordan fence](https://github.com/eliottcassidy2000/numerology/commit/27b06b0b4170121bd56cc163caf1e78000df97b9): extreme score constraints cap a physical core bank, not merely its scalar register.
- [Reflective extension and symmetric matrix gluing](https://github.com/eliottcassidy2000/translations/commit/ad952e7a182fa00a749dd117fb61254953e6d749): the converse-invariant retained carrier is a real marked middle, not a numerical rank.
- Peer [six-cycle correction for self-converse classes](https://github.com/eliottcassidy2000/each-problem/commit/a5dd3ba5bc6d9484f86a8e7f6ba1b8e037f2f60a) studies global reversing-permutation witnesses; blue SCC words complement this by separating the actual local core stabilizers.

Next: r=7 permits cores through s=16 and begins contributing at n=15; a stronger profile enumeration or structural restriction is needed. This classifies the small-residual nullcone, not every unstable tournament or the unrestricted strong conjecture.
