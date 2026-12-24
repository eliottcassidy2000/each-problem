# In the regular path complex, Paley(7) has no rational H₄
Archive pass opus:2026-03-08:S42. [Historical high-dimensional calculation](https://github.com/eliottcassidy2000/math/commit/23f9620b3aae0781335bd04214fe973be17b0d38). The target is the regular GLMY complex, not one truncated to vertex-distinct paths.

Use the multiset basis from S40: for each start x∈Z/7 and each multiset of d letters from {1,2,4}, take the signed sum of its distinct permutation words, with sign (−1)^inversions. Thus dim Ω_d=7 binom(d+2,2). In degree d−1, the coordinate of a boundary chain on a multiset basis vector is just its coefficient on the sorted word with that start. This lets one compute the boundary in the small basis without computing any nullspaces.

For each source basis vector, expand its multiset permutations. For the first face remove the first step and shift x by that step; for the last face delete the last step and keep x; for each remaining face merge the two steps modulo 7 with the usual alternating sign. Keep only sorted target words in {1,2,4}; forbidden face contributions vanish by S40, and unsorted allowed faces are already determined by the sorted ones. For d=1,…,9 the resulting *full*, unfurled matrices have ranks
`6,15,27,43,62,85,111,141,174`
over each of F₇,F₁₀₁,F₁₀₃,F₁₀₇. This does not assume semisimplicity in characteristic 7. The finite checks use ordinary sparse row elimination, not floating point.

These ranks are exact over Q as well, not just lower bounds. The first rank is 6 by the usual connected graph incidence map. Then rank(∂_(d+1))≤dim Ω_d−rank(∂_d) because ∂²=0. In each successive degree the modular rank already meets this upper bound, so induction determines the rational rank. Therefore β_d=0 for 1≤d≤8 over Q and over the four checked fields. In particular the previously reported six degree-four classes do not occur in the regular complex. This check says nothing about Paley(11)'s higher regular homology, integral torsion at other primes, or degrees beyond eight. A β-vector alone also would not identify any homotopy type.

The key retained data are the allowed repeated-vertex words. This is the Fourier-side version of S41's repeated-endpoint incidence block; taking an artificial top degree before adding those words can turn a boundary into a spurious higher homology class.
