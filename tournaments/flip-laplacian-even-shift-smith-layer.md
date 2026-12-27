# The first even flip Smith layer is invariant under every even shift

Let D=Σ_e(1−F_e) be the physical flip Laplacian on a tournament-relabeling orbit lattice. The result holds for unmarked classes and for any subgroup of vertex permutations used to keep labels, colors or other vertex marks. The [wreath contraction](https://github.com/eliottcassidy2000/each-problem/commit/e2c74b90d60763cf35124d2376c24948e7ee82b2) proves that mod two, W=ker D̄=im D̄ at every n≥3. Keep flip multiplicity; replacing the quotient by its simple graph invalidates this argument.

## Exact pencil reduction over Z₂

The free orbit lattice has even rank 2h. Choose lifts v_i of a mod-two complement to W, so (v_i,Dv_i) is a Z₂-basis. Since D² is divisible by 2, in this basis

    D = [ 0  2B ]
        [ I  2C ].

For any λ∈Z₂, swapping the two block rows and eliminating beside the identity gives Smith equivalence

    D−λI  ~  I_h ⊕ (2B+2λC−λ²I).

For odd λ all factors are odd. For λ=2k the remaining block is 2(B+2kC−2k² I). In particular the number of valuation-one factors is exactly rank(B mod 2), independent of k. The formula includes shifts producing zero factors, counted separately from the finite valuations. More generally, if k≡k' mod 2^s, the remaining blocks are congruent modulo 2^(s+2). Thus their Smith valuations strictly below s+2, and the total number at or above that level including zero, agree.

## A basis-free three-flip observer

The first even layer can be evaluated without constructing the paired basis. On W take x↦[D·lift(x)/2] in coker D̄; choices of lift differ by im D̄. Its rank counts the valuation-one factors by diagonal Smith reduction. Compose with the surjection onto W given by D̄ on the input and the isomorphism coker D̄→W given by D̄ on the output. The resulting operator is D³/2 modulo 2.

Writing δ_e=1−F_e, the factors commute on the labeled cube and δ_e²=2δ_e. In the expansion of D³/2, terms supported on one or two distinct edges have even coefficient after reducing powers; support on three distinct edges contributes coefficient 3. Thus the operator is exactly

    E₃=Σ_(e<f<g) (1+F_e)(1+F_f)(1+F_g)     over F₂.

The individual edge operators need not descend, but this symmetric sum does. In particular a flip of a prescribed edge subset of size s≤3 has coefficient binom(M−s,3−s) mod 2, M=binom(n,2). This is a direct weighted quotient rule, not an unweighted distance-three adjacency.

Exact unmarked enumeration gives:

    n                       3   4   5   6    7
    tournament classes      2   4  12  56  456
    valuation-one factors   0   0   2  12  113

Replay: take all orientation masks on lexicographic upper pairs, assign each to its least full relabeling mask, and for each class XOR every subset of at most three flip bits with odd coefficient binom(M−s,3−s). Reduce the resulting class rows by binary elimination. Toggling several different source masks into one class must retain all occurrences modulo two.

The [clock-versus-cokernel atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel) motivates separating the odd factors from the next valuation. Three archive lenses: [skew residue bookkeeping](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) keeps the prime-local normalization, [degree-dependent detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) warns against inferring a higher layer from a first observer, and [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) suggests separating repeated edge supports before taking the quotient. No all-order formula for rank E₃ or for the higher Smith multiplicities is claimed.
