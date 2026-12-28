# S243b — exact signed permutation displacement cycle index and two-flip asymptotic

Source [Opus S243b](https://github.com/eliottcassidy2000/math/commit/c0d053e29c8a41500ea78b871ff6015055d89f33). The archived Case B factorial agrees at n=3,4,5, and n=6, but first fails at n=7. This note gives a corrected all-order signed cycle-index observer and a new asymptotic for two-flip near-relabelings. It counts actual permutation witnesses, not distinct collisions in the simple metagraph.

## General signed displacement

For a labeled tournament T on n vertices and permutation σ let D(T,σ)=dist(T,σT), the number of unordered arcs that differ. On each σ-orbit of unordered pairs of length L, the product of the orientation signs of its action around the orbit is negative iff advancing around the orbit exchanges its two endpoints. Write s=0 for a positive orbit, s=1 for a negative orbit.

**Theorem.** Under the uniform labeled tournament, the mismatch indicator bits on an orbit are uniform among the binary words with parity s; different orbits are independent. Indeed write the discrepancy equations as a cyclic signed permutation difference over F₂. Summing them forces exactly the indicated parity, and every allowed discrepancy word admits precisely two initial orientations on the orbit. Consequently

`E_T[z^D] = ∏_orbits 2^(1−L) Σ_(j≡s mod 2) binom(L,j) z^j.`

For a permutation of vertex-cycle lengths a_1,...,a_r the list of pair-orbits is explicit:
* within a vertex cycle of length a, there are floor((a−1)/2) positive orbits of length a and, for a even, one negative orbit of length a/2;
* between two distinct vertex cycles of lengths a,b there are gcd(a,b) positive orbits of length lcm(a,b).

Thus the minimum possible distance is exactly the number of even vertex cycles, and all distances with the compatible parity and feasible orbit bounds occur. Multiplying by the partition multiplicity n!/∏_a(a^m_a m_a!) and summing gives the exact all-order displacement histogram S_k=Σ_σ #{T:D(T,σ)=k}. In particular the coefficient of z² arises either from one positive orbit carrying two mismatches (no even vertex cycles), or from two negative orbits each carrying one mismatch (two even vertex cycles). A signless orbit count loses both the parity and the two-mismatch allocation.

## Corrected physical Case B

To actually swap the two endpoints of a literal hypercube edge {T,T^e}, σ must have D(T,σ)=1 and must fix the unordered pair e. Hence σ contains precisely one 2-cycle, all other cycles odd. Its negative pair-orbit has length one. The 2-cycle must have identical contact to every remaining vertex, by the odd order of the permutation on the remainder (equivalently by the signed orbit formula). The original derivation dropped the second contact constraint and did not remove even cycles in the remainder.

Contracting the twin pair gives a tournament with one individually marked vertex. If R(N,1) denotes the number of such rooted tournament isomorphism classes, the Case B Burnside contribution to physical undirected edges is exactly R(n−1,1)/2, as also follows from the [matching-marked fixed-class formula](https://github.com/eliottcassidy2000/each-problem/commit/cca87d6d3c06603b0ebd5adddd3611815e74fb00). The division by two is the choice of labeled orientation before treating the literal cube edge as unordered. Equating the entire distance-one index with physical edge swaps would wrongly include, for example, an even vertex cycle of length four, whose negative pair-orbit has length two.

## Sharp asymptotic for the two-mismatch observer

Let A_2(n)=E_T #{σ:D(T,σ)=2}=S_2/2^m with m=binom(n,2). Then

`A_2(n) = 6 binom(n,3)(n−2) 2^(−2n+4) + 3 binom(n,4) 2^(−2n+6) + O(poly(n) 2^(−9n/4))`

and hence A_2(n)~24 n⁴ 2^(−2n).

For one 3-cycle (2 binom(n,3) permutations), the moving unordered-pair orbits consist of n−2 orbits of length three, all positive. The discrepancy-zero probability is 2^(−2(n−2)), and there are 3(n−2) possible two-mismatch sets. For two disjoint transpositions (3 binom(n,4) permutations), there are two fixed negative singleton orbits and 2(n−4)+2 positive two-cycles; the mismatch set is forced and its probability is 2^(−2n+6). A single transposition or 4-cycle cannot have even distance two. The identity has distance zero. These exhaust support sizes at most four.

For support size s≥5, the number c of nontrivial vertex cycles is at most floor(s/2). Pair-orbits between moving and fixed vertices alone impose (n−s)(s−c) independent constraints, so the probability is at most binom(m,2)·2^(−(n−s)ceil(s/2)) for any such permutation. There are ≤n^s permutations of support s. For 5≤s≤n/4, this is bounded by poly(n) times a geometric sum in n²·2^(−3n/4) whose first terms (s=5,6) have exponent at least 9n/4. For s>n/4 there are Ω(n²) moved unordered pairs, contributing at least half as many independent constraints, as in the [normalized-gap proof](https://github.com/eliottcassidy2000/each-problem/commit/4f2ed19c0be2119b2da8663ec073132856f0ce39); the n! multiplicity and polynomial mismatch choices still give super-exponential decay. This proves the remainder bound.

The two leading witness types encode distinct physical patterns (three-cycle rotation or two paired flips). One must still quotient out repeated witnesses and possible loop-only collisions before making an exact simple edge-count claim. This is why even a sharp near-relabeling law is not an exact formula for the simple metagraph.

## Exact replay

Brute force every labeled orientation and permutation for n=2..5:
```json
[{"n":2,"S":[2,2,0],"B":1},{"n":3,"S":[12,12,12],"B":6},{"n":4,"S":[96,144,240],"B":48},{"n":5,"S":[1440,1920,5760],"B":720}]
```
Partition cycle-index totals S_0,S_1,S_2:
```json
[{"n":2,"S":["2","2","0"]},{"n":3,"S":["12","12","12"]},{"n":4,"S":["96","144","240"]},{"n":5,"S":["1440","1920","5760"]},{"n":6,"S":["40320","43200","144000"]},{"n":7,"S":["2298240","1653120","4959360"]},{"n":8,"S":["277401600","127411200","257402880"]},{"n":9,"S":["69504583680","19932272640","24966144000"]},{"n":10,"S":["35319313612800","6252393369600","4764933734400"]},{"n":11,"S":["36074937649766400","3884844760473600","1814375033856000"]},{"n":12,"S":["73818127622769868800","4761852407333683200","1358954639194521600"]},{"n":13,"S":["302272757831386511769600","11515617635065941196800","1984464440736428851200"]},{"n":14,"S":["2475987587480231226526924800","55013636945643716512972800","5646052067876223536332800"]}]
```
Physical undirected edge swap Burnside sums and Case B versus archived factorial:
```json
[{"n":3,"phys":"6","B":"1","archive":"1"},{"n":4,"phys":"48","B":"2","archive":"2"},{"n":5,"phys":"720","B":"6","archive":"6"},{"n":6,"phys":"17280","B":"24","archive":"24"},{"n":7,"phys":"745920","B":"148","archive":"120"},{"n":8,"phys":"61286400","B":"1520","archive":"720"},{"n":9,"phys":"9844208640","B":"27128","archive":"5040"},{"n":10,"phys":"3114613555200","B":"858304","archive":"40320"},{"n":11,"phys":"1940225359564800","B":"48606736","archive":"362880"},{"n":12,"phys":"2380100489212723200","B":"4968877952","archive":"3628800"},{"n":13,"phys":"5757202738709168947200","B":"924551711584","archive":"39916800"},{"n":14,"phys":"27505951808553236732313600","B":"315513775619328","archive":"479001600"}]
```

Three archive links: [signed orbit cycle index](https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b), [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The peer's [exterior clock exact cyclic defect](https://github.com/eliottcassidy2000/each-problem/commit/dbddf4856f4de3e98e0f834768dd430b7e9aa685) similarly distinguishes bare holonomy from physical support: the parity per pair-orbit is the exact obstruction here.
