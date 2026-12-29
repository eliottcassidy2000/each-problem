# The marked odd-cycle boundary closure has rank binomial(2r,r)

The [long-return transfer](https://github.com/eliottcassidy2000/each-problem/commit/f2e973890924fca40816f577d11b43c06450f9d8) retains r open directed paths with named ports at a cut. In the abstract fully marked closure bank, let a prefix signature be (σ,p), σ a bijection from the r input ports to the r output ports, p_i the parity of the vertices in prefix strand i. A suffix signature (τ,q) pairs output back to input and has parity q_j on the suffix strand starting at output j. Index all port labels by [r]. Assume the two sides have disjoint physical vertices, so closure adds their parities. Formal abstract signatures need not all be physically available from a specified partial staircase.

Let C((σ,p),(τ,q)) be the result of closing them: zero if any closed component has even length, and 2^{number of cycles} otherwise. Over Q, or any field of odd characteristic, its exact rank is binomial(2r,r). This is a linear compression, not a collapse of named signatures as sets.

## The factorization

Closing follows the cycles of π=τσ. A cycle with vertex-parity bit e contributes 1−(−1)^e. Expand the product over cycles; choose a union S of cycles. For this term T=σ(S), τ(T)=S, and the phase is (−1)^{sum_{i in S} p_i + sum_{j in T} q_j}. Its additional sign is

    (−1)^{#cycles(π|S)} = (−1)^|S| sgn(τ:T→S) sgn(σ:S→T),

where signs of bijections compare the increasing orders of their source and target sets. Accordingly C=UV^T with columns indexed by (S,T) of equal size and entries

    U_(σ,p),(S,T) = 1[σS=T] (−1)^p(S) sgn(σ:S→T),
    V_(τ,q),(S,T) = 1[τT=S] (−1)^(q(T)+|S|) sgn(τ:T→S).

Both sides have full column rank. For U, Fourier extraction in p isolates any prescribed S, and then choose σ carrying that S to the prescribed T. These linear combinations of rows give each coordinate unit. For V extract T and choose τ to S. Normalized extraction divides only by 2^r, valid in odd characteristic. Thus rank equals the number of equal-size pairs, sum binomial(r,k)^2=binomial(2r,r). The ranks start 1,2,6,20,70,252 versus 1,2,8,48,384,3840 raw signatures. No special form of the return lengths appears in the formula.

## Why it is not a set quotient

If two prefix signatures have the same matching but different parities, close with τ=σ^-1 and choose all first-signature singleton cycles odd; the other fails. If their matchings differ, the same test gives either zero or a strictly smaller power of two for the other (it closes fewer than r cycles). Hence every prefix row is distinct as a row over the integers, despite the smaller linear interface. For restricted physical continuations the corresponding submatrix may have smaller rank or equal rows. The result gives the exact boundary algebra for evaluating at 2; it does not assert the same rank at other fugacities, or that arbitrary closures are all physically realizable on a given board.

Archive comparisons: [injective theta motifs](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) require shared endpoints before taking a trace; [the mandatory coefficient archive](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) separates a signed local coordinate from an unmarked dimension; [the named-contact atlas](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) suggests recording both shores before any boundary quotient. Formal parity characters eliminate linear redundancy without erasing the underlying named spine.
