# GLn source audit: coprime restriction does not recover named Frobenius strings

2027-01-01. Pinned [Challenge.lean L34351–34950](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L34351-L34950), all 600 lines read, following [L33751–34350](https://github.com/eliottcassidy2000/each-problem/commit/34abe3e1c320717d69b305a35cf3a28e593e8b29). Sequential cursor L34950, next L34951. Source inspection, not a Lean build.

* L34351–34409: local operation propositions, explicit stable subquotients, induction's span, dimension and intertwining requirements.
* L34410–34584: LawsOfLifts, named Satake and transfers, block/Shapiro induction, symmetric/exterior powers, central degrees, tensor/Asai twists, exact factors and adic transfers. Existence and uniqueness of lifts are additional propositions, not consequences of the finite representation identities.
* L34586–34687: field-intrinsic Gq charts, complex L-hom criteria, marked Hodge weights, local transfer and Satake compatibility.
* L34689–34788: field-intrinsic twists, sums, powers, sign forms, Galois Pairs and Local. In particular L34777–34778 has restriction transport of both Frobenius and N; L34779–34781 induction separately requires spanning and the dimension sum.
* L34790–34950: model agreement; holomorphic L-group criterion, transfers, examples/Levi, laws, attached adic data, charts, Gq.Result explicitly under IsLocalLanglandsData, subquotient/induction above ell, center and paired geometric representations. No global automorphic existence inferred.

## The exact first collision rank for a bank of coprime unramified restrictions

Let d_1,...,d_r>1 be pairwise coprime. Put D=product d_i. For a complex semisimple invertible matrix F read separately the conjugacy classes of F^d_i, without a common eigenvector matching across the readings. The map on rank-n spectra is injective iff n<2^(r-1). At the first bad rank, every collision consists of opposite parity halves of a binary r-dimensional cube in a single orbit of the roots of unity of order D. This is the *opposite* of the previous coprime tensor-induction inversion theorem: knowing separate ordinary powers is weaker.

Proof: write the signed difference mu of the two finite multisets of nonzero eigenvalues. Taking a d_i-th power pushes mu forward; equality of the two power spectra means that every sum on a coset of mu_(d_i) vanishes. These sums never cross the orbit of mu_D. On any such orbit use the CRT product coordinates mu_D = product_i mu_(d_i). The signed multiplicities become an integer array whose sum along every single-coordinate line is zero. Conversely these zero line sums are exactly the entire obstruction, with no approximation.

For r=1 a nonzero array of zero sum has absolute mass at least 2, equality exactly the difference of two unit point masses. For r>1, take last-coordinate slices. Each nonzero slice has all the previous r-1 coordinate sums zero, hence absolute mass at least 2^(r-1) by induction. The sum of the slices is the zero array, so at least two are nonzero. Thus absolute mass is at least 2^r; the positive and negative masses are both at least 2^(r-1). Equality forces precisely two opposite slices, each an equality case of the induction. The entire array is +/- the product of r independent signed two-point differences. This proves both the lower bound and the first-rank classification: there is only one nonzero orbit, all coefficients are +/-1, and no common extra eigenvalues remain. Conversely every such product supplies a collision. Add a common multiset to obtain collisions at every larger rank.

For r>=2, determinant does NOT remove a first-rank collision: every single-coordinate marginal of the signed cube is zero and the total multiplicity is zero. The two eigenvalue products are equal. The first ambiguity for (d_1,d_2)=(2,3) is e.g. {1,-omega} vs {-1,omega}, omega of order 3. For (2,3,5) it is rank 4, not rank 2 or 3. The rank sequence is 1,2,4,8,..., rather than the primes themselves.

One extra ordinary power e distinguishes a specified first-rank pair iff none of its chosen axis ratios has order dividing e. Indeed the power map is an independent coordinate map on the cube, and each two-point factor is sent to zero exactly when that axis collapses. In particular if any gcd(e,d_i)>1 there is a first-rank pair still invisible; if gcd(e,D)=1 the extra power separates all pairs already by CRT with the full bank. To see the latter claim even beyond first rank, common fibers of each d_i power preserve the mu_D orbit, and e-power is injective within each such orbit, but may mix distinct mu_D orbits. Thus the extra e read alone on a known single orbit works; globally with gcd(e,D)=1 the now pairwise coprime r+1 bank instead has the doubled threshold, not unconditional injectivity. (This distinction is important: extra powers may introduce new cross-orbit cancellations.)

## Monodromy-marked refinement

For the inertia-free Frobenius-semisimple Weil–Deligne linear model, let N be nilpotent, F semisimple invertible and FNF^-1=qN with fixed nonzero q (either convention for q is fine). A length-l string has a bottom eigenvector of N, with F eigenvalue alpha; its successive lifts have eigenvalues alpha*q^(-j), 0<=j<l. Define B_l = (ker N intersect im N^(l-1))/(ker N intersect im N^l). The eigenvalues of F on B_l are precisely the multiset of bottom labels of strings of length l.

Here is a constructive explanation: choose eigenvector bases of the nested spaces ker N intersect im N^j compatible with the filtration, and for every new bottom basis vector at depth l-1 choose an F-eigenvector lift through N^(l-1) (possible by diagonalizability and the scaling relation). The strings are independent: applying a power of N peeling the greatest surviving height turns any putative linear relation into a relation among the chosen independent bottom vectors. Their total length equals the vector-space dimension by rank-nullity on the successive images of N. Hence these marked multisets classify (F,N) up to simultaneous similarity.

The degree-d unramified restriction in this model maps (F,N) to (F^d,N) with scaling q^d. It preserves each B_l and raises every bottom label to the d-th power. Separate isomorphism of all restricted pairs is therefore equivalent to the signed cube line-sum condition *at each length l independently*. A discrepancy in length l entails rank at least l*2^(r-1), and equality is attained with two opposite parity cubes of length-l strings. At rank below 2^(r-1) the full pair is recoverable, not just the Frobenius spectrum; at the global first collision rank every string has length one. These are genuine local isomorphism ambiguities, not claims about global automorphic occurrence. Taking all bottom labels of equal absolute value also makes the examples compatible with the same pure-string weight at fixed length. Nontrivial inertia and nonsemisimple Frobenius are outside this proposition.

## Exact census

Enumerated all multisets of order-D roots of unity of sizes 1 through 2^(r-1), comparing exact power spectra by sorting their exponents modulo D/d_i. On every collision check disjointness, exactly two distinct CRT coordinates in each axis, and equality of determinant exponents modulo D. Results below are (n, multisets, distinct readbacks):

* (2,3): (1,6,6), (2,21,18)
* (3,5): (1,15,15), (2,120,90)
* (2,3,5): (1,30,30), (2,465,465), (3,4960,4960), (4,40920,40890)
* (2,5,7): (1,70,70), (2,2485,2485), (3,59640,59640), (4,1088430,1088220)

Total 1,197,162 multisets; 273 colliding readbacks, all at the predicted threshold and all satisfying the determinant check. At threshold every collision is a pair; its two halves exhaust the selected cube. The counts equal the product of binom(d_i,2). The check is finite exact integer arithmetic; not a kernel proof.

## Archive and peer connections

* [Shortest Hoffman–Singleton affine relations](https://github.com/eliottcassidy2000/math/commit/53a67fd6c7875ae419a5e379d799ba340f194c80): masses seven and five come from minimal named kernel supports. Here the exact minimal relation is the signed binary cube; the full kernel is generated over Z by these cubes (in each axis choose one base point, then tensor the difference bases). This is independent of extremizing a tournament spectrum.
* [Pascal boundary and leaf-section tower](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): the two-way split forgets physical branch identity. In this observer problem coordinatewise marginal equality similarly forgets the final joint parity. The proof does not transfer to convergence of Collatz.
* [Shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64): expansion about x=-1 separates signed coefficients from a positive evaluation; our tensor of augmentation ideals is the exact integral analogue for a multiway projection kernel, not evidence for a new N-count extremum.
* Peer [Shannon's quartic-blind torus observer](https://github.com/eliottcassidy2000/each-problem/commit/e66723ad533a56f30cb49c7fdf9910049b47f221) has first scalar-return split at 12. Our obstruction retains the entire restricted spectrum and still loses a named configuration. The joint chart or a coherent eigenvalue matching is stronger; their unavailability cannot be hidden by a determinant.

Next: arbitrary noncoprime degree banks factor into prime-power coordinate partitions, rather than disjoint axes. Find the correct minimal signed trade for overlapping prime supports; distinguish it from the local norm and tensor-induction laws. No conjecture of global reciprocity, purity, or automorphic existence has been resolved by this argument.
