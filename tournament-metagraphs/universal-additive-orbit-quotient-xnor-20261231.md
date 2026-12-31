# The exact additive quotient of a tournament relabeling orbit: XNOR is not an isomorphism-class group

Historical source [kind-pasteur June 14 S4 / T800](https://github.com/eliottcassidy2000/math/commit/1dbc2a6af6d8f9e760359ff75f9429ec53e83225) proposed 0+0=1 arithmetic (XNOR) as the native algebra of the merged tournament metagraph. We identify exactly what survives as an additive quotient of the labeled tiling cube, including marked blocks and even relabelings. The ordinary set of isomorphism classes does not inherit this law.

## 1. General theorem for a relabeling subgroup

Let n>=1, E all unordered pairs of [n], V=F2^E. Encode a labeled tournament by its bits of disagreement with the increasing transitive order. A permutation σ of vertex names acts as x↦P_σ x+b_σ, where P_σ permutes the unordered-edge coordinates and b_σ marks the reversed pair orientations of the transported reference. The b satisfy the affine cocycle identity b_(στ)=b_σ+P_σ b_τ.

For a subgroup H≤S_n, the universal additive quotient that identifies x with every relabeling σ·x is V/K with
K=span_{F2}{(P_σ−I)x, b_σ : σ∈H,x∈V}.
Indeed identifying all affine differences (P_σ−I)x+b_σ requires killing b_σ at x=0 and then killing all linear differences separately. Conversely this span kills every required difference. Every group homomorphism from V constant on the orbits therefore factors uniquely through V/K. The same holds for an affine additive read after removing its constant origin offset; the target can be any abelian group, since the image of V is necessarily of exponent two.

The permutation coinvariant quotient by K0=span(P_σ−I)V has one F2 basis coordinate per orbit O of H on E: the read is the parity of the bits on each edge orbit. Within one orbit the differences of coordinate generators span exactly the even subspace. In the coinvariant quotient the projected b_σ become a homomorphism χ:H→F2^(E/H) because P_σ acts trivially. Its O coordinate is the parity of the count of pair orientations reversed within O. Thus the universal dimension is
|E/H|−rank span χ(H).
If converse is also identified, complement adds the vector of all ones in V and its image in orbit coordinates is (|O| mod2)_O, so quotient by that additional vector as well. This theorem describes the finest additive quotient, NOT the ordinary orbit equivalence relation, which usually identifies far fewer pairs than the resulting congruence.

For XNOR coordinatewise x⊕y=x+y+1, the identity is the all-ones vector and origin translation x↦x+1 conjugates it to XOR. Since P_σ fixes all ones, the affine relabeling cocycle and constraints are unchanged in that chart. No new additive observer is gained by the choice 0⊕0=1 in each coordinate.

## 2. Consequences

**Full relabeling S_n.** For n>=2, E is a single orbit, and χ(σ) is inversion parity, i.e. the sign character over F2. Any transposition has χ=1, so the universal quotient is trivial, even before converse merging. Thus no nonconstant XOR or XNOR additive invariant can be constant on full tournament isomorphism classes. For n=1 V is already zero. In particular, whenever there are multiple isomorphism classes (n>=3), their ordinary equivalence relation cannot be a group congruence for coordinatewise XOR/XNOR; otherwise it would itself yield a nontrivial additive quotient, contrary to the theorem. Rédei's odd Hamilton count is indeed a mod-two invariant but is constant and has no information about 7 or 21.

**Even relabeling A_n.** For n>=3, unordered pairs are still one orbit, but χ=0. The universal quotient is F2, total flip parity. Converse identification kills that bit iff binom(n,2) is odd, i.e. n≡2,3 mod4. If a tournament is self-converse, every converse isomorphism has sign (−1)^binom(n,2), by the same inversion calculation. Every automorphism is even, because it preserves the total bit parity and relabeling changes that parity by inversion parity. These are parity consequences, not a claim that every even permutation is an automorphism.

**Marked contiguous vertex blocks.** Let ordered physical blocks have positive sizes n1,...,nk with H the product of full symmetric groups within the blocks. Reference labels are contiguous in block order; the choice of a different reference contributes only a coboundary, which vanishes after coinvariants. Each unordered pair of distinct blocks has one cross-edge orbit; within each block of size>=2 one internal orbit. A permutation inside blocks never reverses a cross-block reference orientation, so χ has no cross-edge coordinate. An internal adjacent transposition reverses exactly one edge in its own internal orbit, killing that bit independently. The universal quotient identifies precisely the binom(k,2) cross-block parities. Its dimension is binom(k,2) before converse merging. Complement toggles the cross orbit ij by n_i n_j mod2, hence subtracts exactly one dimension if and only if at least two of the block sizes are odd. For the root stabilizer sizes 1,n−1, this is the root outdegree parity up to fixed reference sign, and converse kills it exactly for even n. For a subgroup of odd order, χ necessarily vanishes (homomorphism to a 2-group), so every edge orbit parity survives before complement.

These exact constraints distinguish the arithmetic of labeled choices, the quotient of their additive group, and the set of physically realized isomorphism classes. The marked quotient can carry genuine parity information, while fully forgetting all labels erases every additive bit. None of this claims that nonadditive class invariants are trivial or that Hamilton-path values are characterized by parity.

## Replay

Compute K directly from affine differences on generator permutations, with one bit mask for each P_σ e_i+e_i and b_σ; generator relations suffice because, modulo the span, every generator acts trivially. Gaussian elimination over F2 agrees with the formula for full S_n and A_n as applicable through n=10, and every ordered composition of n into contiguous blocks for n=1..10, with and without converse: 2,086 checked dimensions. Independent mathematical audit verified universality, group cocycle, parity and all block cases.
