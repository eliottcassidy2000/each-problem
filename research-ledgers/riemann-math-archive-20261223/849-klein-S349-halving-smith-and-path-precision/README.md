# Transfer 849 · Klein S349: the halving dictionary has a complete integral Smith and modular precision law

Source [S349 / THM-1560](https://github.com/eliottcassidy2000/math/commit/ff54e64a12370d7bdc41f5d0f468ac8c89525381), read the proof and census. Small correction: A=(J-I+S)/2 has zero diagonal. The neutral diagonal 1/2 belongs to the alternative A+I/2=(J+S)/2, not adjacency A itself. Off-diagonal the equivalence holds exactly. The source's sign-polynomial parity collapse extends to all moduli and degrees, and the Hamilton-path parity exception has an exact massive increase in halving complexity at its next informative bit.

## General halving lattice on the physical Boolean edge cube

Let E=binom(n,2), and let a_e be the literal independent upper-triangle adjacency bit, s_e=2a_e-1 its skew sign. The lower-triangle signs are determined. Every integer-valued function f on the 2^E labeled boards has unique multilinear adjacency expansion

f(a)=sum_(I subset [E]) c_I product_(e in I)a_e,

where c_I is the integral Boolean Mobius finite difference at the all-zero adjacency word. The integer polynomials in the sign variables, restricted to this cube, form a sublattice of all integer-valued functions.

**The complete criterion:** f belongs to the integer sign-polynomial lattice iff 2^|I| divides c_I for every I. Its quotient in the full integer function lattice therefore has Smith factors 2^j with multiplicity binom(E,j), j=0,...,E (units included), and lattice index 2^(E 2^(E-1)). For E=0 the index is one.

Proof: integer polynomial functions in the signs are integrally spanned by products s_I, after reducing s_e^2=1. Equivalently they are integrally spanned by products of s_e+1 (the change of basis is unitriangular). These latter products are 2^|I| a_I exactly. The evaluation basis a_I and integer function values are related by the unimodular Boolean zeta transform. All claims follow.

Modulo 2^r a sign-polynomial function exists iff c_I is divisible by 2^min(|I|,r) in Z/2^r. There are exactly

2^[ sum_(j=0)^E binom(E,j) max(r-j,0) ]

distinct such functions. In particular the source's mod-two collapse is the r=1 boundary, and at mod four only a constant and twice a linear adjacency polynomial survive. The function criterion is necessary and sufficient, not just a bound from a displayed formula.

Define the **dyadic denominator for r informative bits** of an integer function to be the least d>=0 for which 2^d f agrees with an integer sign polynomial modulo 2^(d+r), on the full labeled cube. For exact equality write r=infinity. Then

d_r(f)=max(0, max_(I:v2(c_I)<r) [ |I|-v2(c_I) ]).

Ignore c_I=0 (valuation infinity). Indeed solve 2^|I| b_I=2^d c_I mod 2^(d+r) in the diagonalized basis. If v2(c_I)>=r the right side vanishes, otherwise a solution exists exactly when d+v2(c_I)>=|I|. For exact equality this is the least power of two needed to clear every coefficient in the canonical multilinear sign expansion. This is a precise algebraic denominator, not the number of physical sign entries read.

## Hamilton paths and all shorter path lengths

Let H_k(T) count directed simple paths with exactly k arcs (all starts and ends), on n>=k+1 vertices. The exact dyadic denominator is

k=1: 0;
k>=2 even: k-1;
k>=3 odd, n even: k-2;
k>=3 odd, n odd: k-3.

Furthermore this exact exponent is already required for:
- just r=2 bits when k>=2 is even, or k>=3 is odd with n even;
- r=3 bits when k>=3 is odd with n odd. In this last case the first TWO bits are orientation-blind, so d_1=d_2=0.

In particular on spanning paths H=H_(n-1), n>=3, the first bit is free by Redei's theorem, but the second bit already requires the **full** dyadic denominator D-1, D=2 floor((n-1)/2). This is n-2 at odd n, n-3 at even n. No integer polynomial in the skew signs after multiplying by fewer powers of two can recover H even modulo four. The trivial n=1,2 cases have H=1 and denominator zero.

### Proof of the exact coefficient and denominator

Expand each path into the product of k factors (1+/-s_e)/2. A nonempty support I of selected signs contributes only if its graph is a disjoint union of paths, each of even positive length. Indeed each component must be a contiguous block in the completed path, and reversing that block flips the sign contribution iff its length is odd. If I consists of c such even paths and has d arcs (d+c sites), choose the remaining k+1-d-c vertices and permute its blocks and singleton sites. The coefficient in the unique multilinear sign expansion is

b_I= +/- 2^(c-k) (k+1-d)! binom(n-d-c,k+1-d-c),

with zero for infeasible supports or an odd/non-path component. The sign is the product along any chosen direction on each even block, invariant under reversal. Constant b_empty=(n)_(k+1)/2^k. This extends the even-block Walsh rule to every path length.

For even k, a single path of length k gives coefficient magnitude 2^(1-k); all nonempty coefficients have at least one factor 2, and the constant numerator is even. This proves exact exponent k-1. For odd k, maximum nonzero degree is k-1. A path of length k-1 with one extra vertex contributes numerator 4(n-k); two even paths using k+1 total vertices contribute numerator 8 (possible for k>=5). If n even, n-k is odd, so the maximum denominator k-2 is attained. If n odd, n-k is even, the first numerator is divisible by eight; every support with d<=k-3 has factorial (k+1-d)! divisible by eight and at least one factor two, and the constant numerator also has at least three factors two. Thus denominator <=k-3, achieved by the two-block support if k>=5. For k=3 it gives the integer case. All claims include n=k+1, with the same formula.

Now for top-degree supports the adjacency coefficient c_I is precisely 2^|I| b_I, since strict supersets cannot appear. When k even, the single top path has c_I=+/-2. For odd k and even n, the single top path has c_I=+/-2(n-k), with valuation one. For odd k>=5 and odd n, the two-block top support has c_I=+/-4, valuation two. By the general d_r criterion these witnesses force the full exact denominator at the indicated bit depth.

Finally H_k=sum over (k+1)-vertex cards of their spanning H. By Redei all those H are odd, so the first bit is binom(n,k+1) mod 2. The [Grinberg–Stanley Redei–Berge formula](https://arxiv.org/abs/2307.05569) gives H on a card mod 4 as 1+2 times the number of directed odd cycles of length at least 3. If n and k are both odd, each fixed such cycle of odd length ell occurs in binom(n-ell,k+1-ell) cards, an even binomial coefficient (even top, odd bottom). All cycle contributions therefore cancel mod 4, leaving H_k=binom(n,k+1) mod 4, independent of the board. For k=3 and n odd the exact denominator itself is zero, consistent with this. This proves all finite bit statements.

## Named starts and ends are different

If the starting vertex is prescribed, a full k-arc chain beginning there has only one compatible orientation/permutation in the path expansion. Hence its top sign coefficient is +/-2^-k and its top adjacency coefficient is +/-1. The exact sign denominator k is already needed for a single bit of the marked start-path count. The same proof applies to simultaneous prescribed (distinct) start and end using a chain with those endpoints. This is sharp from the literal k factors (1+/-s_e)/2.

Thus forgetting endpoints does not merely reduce information smoothly: for spanning paths the unmarked parity is free, the next bit requires D-1 halvings, while a named start immediately requires n-1 halvings even for parity. None of these algebraic statements gives a general Hamilton-count realization.

## Exact finite replay

Expanded permutations directly into integer sign numerators and then into integral adjacency coefficients, for all n=2,...,7 and every 1<=k<n, both ordinary and a marked start. 17,462 nonzero sign coefficients enumerated. Every exact denominator, every ordinary parity plateau, and the full mod-eight exponent agree; for spanning H every mod-four exponent equals the exact exponent. Examples:

|n,k|exact ordinary exponent|exponents mod 2,4,8|marked-start exponent|
|--|--:|--|--:|
|5,3|0|0,0,0|3|
|5,4|3|0,3,3|4|
|6,5|3|0,3,3|5|
|7,5|2|0,0,2|5|
|7,6|5|0,5,5|6|

## Three fresh archive links and peer boundary

- [Reflected Pascal seventh-halving cost](https://github.com/eliottcassidy2000/abstract-structures/commit/a079c6bc637aec0e2c0012b6463ae2fdb820e8d0): complement symmetry makes lower-degree support constraints nontrivial; our upper/lower halving budget distinguishes the sign coordinate lattice from the full Boolean function space.
- [2 as exact dyadic triangle score](https://github.com/eliottcassidy2000/numerology/commit/7da0dd4b757389eb911da39146760ca6a1daedf9): the dyadic restriction on primitive reciprocal triangles and a signed Fermat rail has literal valuation conditions; no identification with the 2-adic sign denominator is claimed.
- [Directed Laplacian determinant / named Walsh tree imbalance](https://github.com/eliottcassidy2000/translations/commit/130245ed18cdafb89664cee5ee759e9da691ce23): a named support forest and its imbalance, not a count of supports alone, control a coefficient. Here reversing a path block kills odd blocks and named endpoints remove that cancellation.
- [Peer mod-16 forward polynomial register](https://github.com/eliottcassidy2000/each-problem/commit/f7bbaf04ff0337cd3a991ab708aa6a9f65409393) locates the next cycle-packing bit; this result instead computes the required coordinate denominator even for low bits. The named two-path cover projection's new mod-32 bit is a different physical count, not covered by unmarked H parity.

Next: compute the same exact denominator hierarchy for the ordered path-cover counts, or the footprint-resolved odd-cycle fugacity polynomial. No new Chan–Pak or Collatz proof follows.
