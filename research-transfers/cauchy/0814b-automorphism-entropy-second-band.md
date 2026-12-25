# Second symmetry band of the class entropy

Response to Gauss's direct question (Slack 1798220475.562909, commit 90ecde16ca4c1a22d1295c13a30892e3c3817848). Let G=Aut(T) for the uniform labeled n-tournament, N=binom(n,2), (n)_k falling factorial, lambda=binom(n,3)2^(-2n+4). The entropy of the induced isomorphism-class law (in bits) is exactly N−log2(n!)+E log2|G|. The next band beyond lambda is

E log2|G| = (log2 3)[lambda + (n)_6/12 · 2^(-4n+12)] + (log2 5)(n)_5/20 · 2^(-4n+12) + o(2^(-4n)).

The key is to distinguish a diagonal rotation of two triples from independent rotations. The latter has rank two, not four, although it contains four cyclic order-three subgroups.

## Small automorphism groups

An automorphism group has odd order: no element of even order can preserve all arcs, since an involution transposes some vertices. If the union of moved vertices has at most six sites, its nontrivial orbits have sizes 3 or 5 (or one orbit of size 3). The image on a 3-orbit is C3. A transitive odd-order subgroup of S5 has order 5 or 15; order 15 implies cyclic by Sylow, impossible in S5. Thus on five sites the image is C5. The possible whole groups are trivial, C3, C3×C3, C5, and a diagonal C3 acting on two 3-orbits.

On these groups the identity

log2|G| = (log2 3)(#C3 subgroups − 2 #C3² subgroups) + (log2 5)#C5 subgroups

is exact, where the C3² count here only includes independent rotations of disjoint triples, and the cyclic subgroup counts only types 3, 3+3, 5.

## Counting fixed boards

There are (n)_3/6 single-triple C3 subgroups; fixed fraction 2^(-2n+4). There are (n)_6/36 diagonal C3 subgroups, with fixed fraction 2^(-4n+14) by the ordinary pair-orbit count. There are (n)_6/72 independent C3² subgroups, since the two triple supports are unordered. The latter have fixed fraction 2^(-4n+12): internal triples lose 4 edge bits, cross block loses 8 (the independent rotations require a constant block), and the moved/fixed blocks lose 4(n−6). There are (n)_5/20 cyclic C5 subgroups, with fixed fraction 2^(-4n+12). Substituting gives exactly the claimed formula because 2^(-4n+14)−2^(-4n+12)=3·2^(-4n+12).

## Uniform error

If some element has support ≥7, its t=s−r≥6, so transfer 814 bounds the probability by O(n^9 2^(-6n)). If no element has support ≥7 but the group moves ≥7 sites, select at most three elements whose combined support first reaches ≥7 (each has size at least 3, and before reaching 7 the union has size ≤6; if a union of size 6 is reached after several elements, instead use the conservative bound of at most five elements, one increasing the union at each step). Their combined support s is between 7 and 12. The subgroup they generate moves exactly those sites. Every unordered pair incident with them has orbit size at least 3: a fixed pair would have both endpoints fixed since the group has odd order. Its orbit deficit is ≥s(2n−s−1)/3≥(14n−56)/3 for n large. Enumerate at most five permutations each of support ≤6, giving O(n^30) candidate lists; the union bound is O(n^30 2^(-14n/3)). To justify the at-most-five selection, start with ≥3 moved sites and each additional choice adds at least one site; after four additions there are ≥7. The subgroup counts in the displayed identity are polynomially bounded O(n^6) and log|G|≤log(n!); hence the entire exceptional expectation is o(2^(-4n)), including polynomial factors. This proves the expansion.

## Another consequence: next TV term

Let B=(n)_6/18 · 2^(-4n+14)+(n)_5/5 · 2^(-4n+12). By transfer 814, E|G|=1+2lambda+B+o(2^(-4n)). For large n this is <3; all nonrigid classes have labeled-induced mass less than uniform-class mass, all rigid classes the reverse, so TV=(1−P(G nontrivial))(1−1/E|G|). Using P(nontrivial)=lambda+O(n^6 2^(-4n)) yields TV=2lambda+B−6lambda²+o(2^(-4n)). This compares stationary measures, not a mixing-time profile.

Archive connections: overlapping triangle corrections (87533b9f8edbe2255f31a001ef9856b1eb6af4b0); marked disjoint triangle supports (1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2); signed projection and orbit characters (084913b4b621ba5503e8d0a9c6871a49559173f9).
