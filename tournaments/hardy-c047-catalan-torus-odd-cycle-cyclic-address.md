# An actual additive torus address for the 11 odd cycles of the height-23 tournament

Corpus C047, lines 23001–23500 of the owner-supplied conversation, reviewed in full (2026-12-29). Only the mathematical derivation is shared here, not the original transcript. The earlier comparison noted that the 11 odd directed cycles of the one-apex (2,3) tournament and the determinant-11 torus kernel had equal cardinality but no map. The following is an explicit general address with an inverse, and a rigorous symmetry limitation.

## 1. All-order cyclic address, beyond the (2,3) case

Let the base be a transitive ordered chain consisting of a first block A of size two and a final block B of size b>=2, together with apex r which beats A and loses to B. All directed cycles contain r. A physical odd cycle is specified by a subset of the chain meeting both blocks and having even size; the order around the cycle is forced. Put Q=2^(b-1). There are Q odd subsets of B and Q-1 nonempty even subsets of B. The first block has two singleton choices and one nonempty even choice. Thus the cycle count is
```
C=2Q+(Q-1)=3Q-1,       H=2C+1=6Q-1.
```
Use weights on the named A-sites Q-1 and 2Q-1, and on the B-sites one 0 and 1,2,4,...,2^(b-2). The zero-weight site is a parity completion bit, not an absent physical vertex. Let s in [0,Q-1] be the binary sum of the nonzero B weights. Exactly one choice of the zero-weight site makes B odd, and one makes it even; in the even case s=0 gives the empty set and is excluded.

The weighted sum of a physical odd cycle modulo C is its address t. If A is the first singleton, t=Q-1+s occupies [Q-1,2Q-2]. If A is the second singleton, t=2Q-1+s occupies [2Q-1,3Q-2]. If A includes both sites, s=1,...,Q-1 and t=3Q-2+s mod C=s-1 occupies [0,Q-2]. These three disjoint intervals partition Z/C. They give an inverse: choose A by the interval, recover s by subtracting the indicated offset, decode s in binary and then set the zero-weight bit to match A parity. This is an additive (subset-sum) bijection to the cyclic register, not just matching counts.

For b=3, Q=4, C=11, the weights are (3,7;0,1,2). Compose the map with the torus kernel coordinate t -> (2t/11,t/11) mod Z^2 from the [archived Catalan torus proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/catalan_carmichael_torus11_runner_20261129/README.md), which has exponent matrix [[2,7],[3,5]]. This gives the precise 11-to-11 bridge. More generally the monomial exponent matrix
```
[[2,C-4],[3,C-6]]
```
has determinant -C for b>=3. In coordinates u=x/y^2 it becomes the map (u^2 y^C,u^3 y^C), whose kernel is {(z^2,z): z^C=1}; the quotient output ratio gives u. Its two row degrees C-2,C-3 are consecutive. At b=3 these are 9,8, the original Catalan pair. This is a finite torus phase correspondence; it does not identify a Keller map, and a group of C distinct geometric points should not be asserted in characteristic dividing C.

## 2. Reflection is an actual piecewise binary involution

Center the cyclic address at t0=Q/2-1. The reflection t -> 2t0-t mod C is inversion in this centered torus chart. On the physical cycle subsets:
* Between the two singleton A branches it interchanges those singletons and takes s -> Q-1-s (binary complement of the b-1 weighted sites), then resets the zero-weight B bit to odd parity.
* On the double-A branch it takes s -> Q-s (binary negation modulo Q, with s nonzero), then resets the parity bit to even.

Both operations preserve actual cycles and are mutual inverses, not an inferred symmetry of the unlabeled tournament. This gives exactly one fixed cycle (double-A, s=Q/2) and (C-1)/2 inverse pairs. In the five-site chain, b=3, this is five pairs and a singleton. The original torus Frobenius map on these centered pairs (multiplication by 2 modulo 11) has a single orbit of length five; the explicit interval decoder makes it a concrete piecewise carry operation on cycles. This uses the named binary weights, not the geometric positions alone. The ordinary odd-cycle Hamilton formula supplies the subsequent height 23 independently.

## 3. Exhaustive sharp five-coordinate rigidity

For b=3, seek *all* weight vectors of five residues modulo 11 whose ordinary subset sums are distinct on the eleven physical odd cycles. Exact complete enumeration of 11^5=161051 vectors gives **120 solutions, one orbit** under nonzero scalar multiplication and permutation within the two blocks. All have precisely one zero in the 3-block and none in the 2-block. A normalized representative is (1,2;0,5,8), which is the same scalar/permutation orbit as (3,7;0,1,2). The orbit size is 10*2!*3!=120: on the first pair (1,2), the only nonzero scalar preserving the unordered pair is 1 since 2^2 !=1 mod 11. Thus the complete census is exact, not an isomorphism count for general larger b. The count 120=5! is an arithmetic echo of the five weight locations, but its actual mechanism is this distinct scalar-times-permutation orbit.

A useful first-moment constraint in this small census: each A coordinate appears in seven cycles and each B coordinate in six, so uniform sums across all residues force 7(a1+a2)+6(b1+b2+b3)=0 mod 11. That reduces normalized searches further, without presupposing which member is zero.

## 4. Full block symmetry is impossible, even with affine torus actions

The named A and B subsets support the natural action of S2 times S_b, permuting their marks and then reading the forced cycle order. This is a symmetry of the subset family, not necessarily a graph automorphism of the transitive chain. No bijection to the cyclic register Z/C can intertwine that entire S_b action with an action by affine cyclic maps for b>=3. Indeed the commutator subgroup of its affine group is contained in the translation subgroup (the multiplicative unit quotient is abelian). A 3-cycle of the B coordinate permutations belongs to the commutator subgroup of S_b; its image must therefore be a translation of order dividing three. But C=3Q-1 is coprime to three, so the image is trivial. The 3-cycle acts nontrivially on physical cycles (choose one A and a B-singleton moved by it), contradictory to bijectivity. In particular no group-automorphism-equivariant address exists either. The explicit ordered weighted chart therefore pays a necessary symmetry-breaking cost. This matches the separate [Paley-7 cyclic radix obstruction](https://github.com/eliottcassidy2000/each-problem/commit/255ee2ee6147bd811624d5fb949de30ab6f35162) but is not a Collatz or Turing-completeness result.

## 5. Replays and prior roots

The full corpus passage's 3->5 critical ledger separates a reciprocal budget from dimension: replacing 6 by 12,18,36 preserves the old unit sum but retaining it adds 1/12. That is a different exact ledger from the odd-cycle count. The arithmetic construction here actually supplies an inverse map between the marked cycle family and a finite cyclic phase register. It does not prove Fermat prime finiteness, Pollock's conjectures, or the planar Jacobian conjecture.

Replay: enumerate all even-size masks on 2+b sites meeting both blocks, for b=2..16. Compute weighted residue, verify no repetition, and verify the reflected subset formula with one fixed cycle. **196,587 literal mask checks**, all passed. For five-coordinate rigidity loop all 11^5 length-five residue words, compute the eleven subset sums, keep the injective ones, then canonically minimize over scalar multipliers and block permutations; the orbit result is above. The domain masks in lexicographic bit-position convention (A first) are 5,6,9,10,15,17,18,23,27,29,30. No heights or masks outside the constructed family are claimed.

Three pinned archive sources examined:
- [Critical simplex ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/simplex_spc_cover_ledgers_20261208/README.md): exact 1/6 split, surface monodromy and commuting-clock obstruction. The cycle map's affine symmetry failure is an independent finite-group obstruction, not that cover.
- [Odd-function floor law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod6_20260917_floor_sums_odd_functions.md): antipodal residue pairing requires retaining the fixed layer. Here the centered reflection has one literal fixed cycle, with complement and negation branches explicitly distinguished.
- [Catalan torus 11 kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/catalan_carmichael_torus11_runner_20261129/README.md): determinant is independent of row sums, and inverse pairs are the 5-fold cyclotomic quotient. The present map fills the originally missing named cycle-to-kernel bijection and exposes why no fully symmetric affine version can exist.

Next: for a larger first block, determine when an additive cyclic address exists beyond the two-singleton plus double branch construction, allowing nonbinary weights, and whether the affine symmetry obstruction needs extra marked digits. This is a precise count-to-phase construction, not a general Hamilton spectrum realization.
