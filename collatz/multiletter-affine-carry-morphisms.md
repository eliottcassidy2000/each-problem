# A larger-alphabet Collatz obstruction from affine carry lanes

The [arbitrary output-block transfer for a binary source](https://github.com/eliottcassidy2000/each-problem/commit/5421a8b3a7ecfbf046b0217ccf340914592e3eed) still uses two source counts. Here is a different, checkable class that really allows more than two observed source letters. It uses common block slope and an affine scalar carry register, not a reduction of the source alphabet to two letters.

Let t be a fixed word of a length-q substitution σ on a finite alphabet, q≥2. Code each letter a by a parity word ρ(a). Suppose all ρ(a) have one common length L and one common odd count h. Let C_a be its ordinary shortcut carry:

    T^L(x) = (3^h x+C_a)/2^L     on the branch ρ(a).

If ρ(a) and ρ(b) are distinct then C_a≠C_b, because reduction of the endpoint numerator modulo 2^L recovers the unique allowed seed residue. For each substitution lane r from 0 through q−1 suppose there are real constants a_r,b_r such that

    C_(σ(a)_r) = a_r+b_r C_a     for every source letter a.

Then **if the coded output is aperiodic, its 2-adic parity seed is transcendental over Q**. This includes genuinely multivalued carry sequences.

## Proof

The set of carries is a finite subset of Z. If it has at most one element the output is periodic. Otherwise each nonconstant affine lane is an injective map of this finite set into itself, hence a permutation. A real affine permutation of a finite ordered set either preserves its order, in which case it is the identity, or reverses it and is the reflection about the midpoint of its endpoints. Hence b_r∈{−1,0,1}, and all a_r are integers actualized by the lane's image.

Let c_j=C_(t_j), and F(z)=Σ_j c_j z^j. The fixed point and the affine condition give c_(qj+r)=a_r+b_r c_j, hence

    F(z)=A(z)/(1−z^q)+B(z)F(z^q),
    A(z)=Σ_r a_r z^r, B(z)=Σ_r b_r z^r.

The carry sequence is not eventually periodic since otherwise its uniquely identified equal-length parity blocks make the output eventually periodic. By the [finite-coefficient Fatou dichotomy](https://arxiv.org/abs/0806.1563) the resulting series is formally transcendental. Also B cannot vanish identically (then the carry sequence repeats with period q). Its first nonzero coefficient is ±1, so B is nonzero at every nonzero point with positive 2-adic valuation.

With α=2^L/3^h the exact inverse affine recursion gives the seed −3^(−h)F(α). Under algebraicity all values F(α^(q^j)) belong to one fixed number field, with logarithmic height O(q^j) by solving the recurrence at each iterate. The [auxiliary-polynomial value proof](https://github.com/eliottcassidy2000/each-problem/commit/de708e2a6ac400a8b2300b6566dddb252acbf31e) applies to the integer-coefficient F: bidegree D gives vanishing order (D+1)^2−1 and eventual nonzero evaluations of that 2-adic order multiplied by q^j v₂(α), against height O(Dq^j)+O_P(1). The product formula contradicts algebraicity. The theorem also excludes finite shifts or prefixes of such a parity tape by rational affine branch maps.

## Example with three observed carries

Use the ternary length-four substitution σ(a)=a012, prolongable on 0. For a=0,1,2, let ρ(a) be the length-24 word of all ones except at position a (zero-based). Its three carries are distinct and its common odd density is 23/24. Lane 0 is identity on carries and lanes 1,2,3 are constants, with all three distinct carries observed in the actual fixed word.

That word is aperiodic: an eventual period divisible by four would give a smaller eventual period after restricting to the variable lane 0. A period not divisible by four would match two different nonzero residue lanes modulo four, whose fixed symbols differ. Thus no eventual period exists. The output parity tape is aperiodic too: if it had a bit period p, then p steps in the equal-length block index would shift the bits by 24p and repeat the coded blocks, making the ternary word periodic. This example uses three carry values; no claim is needed about whether some unrelated binary-source representation also exists.

The [same-address descent atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/same-address-descent) distinguishes literal affine offset from slope. Three archive lenses: [adaptive phase information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) motivates a scalar observable that persists under reindexing; [the six- to eight-deck lift](https://github.com/eliottcassidy2000/math/commit/78df072cac6edbb481920488bc51995750cb3c48) distinguishes a genuine preservation map from a scalar coincidence; [the cocycle rank-sum constraint](https://github.com/eliottcassidy2000/math/commit/9a4e45cb39478e7edfcdc07a2e641d65d1aaa7df) is a contrasting case where retaining two local labels rather than just one value is essential. Non-affine carry lanes and varying slopes are not treated here, nor is general Collatz convergence.
