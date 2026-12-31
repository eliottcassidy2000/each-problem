# Blue degrees are odd at precisely self-converse nodes, at every order

Read [S675b archived n=7 parity audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55714-L55724) and [literal line-lift implementation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/merged_line_parity_even_odd_s675b.py). The weighted black-even side was proved [S675](https://github.com/eliottcassidy2000/each-problem/commit/9ccd78b005d34ffbdc228d1a9beea98029f4f8dd). Here the complementary blue assertion is proved **in all orders n>=3**: in the literal complement-line multigraph merged by true converse, every self-converse node has odd blue degree, every other node has zero blue degree. Degree counts loops twice, as the source explicitly does. This resolves the source's specific corrected parity question, not the simple-graph assertion.

## The marked anti-involution parity lemma

Let T be a tournament and tau an involutive anti-automorphism, so tau reverses every directed arc. Two fixed vertices would contradict this, hence there are m=floor(n/2) two-element orbit pairs and exactly one fixed vertex r if n is odd, none if n is even. A directed Hamilton order P=(v_1,...,v_n) is tau-reversal-symmetric iff tau(v_i)=v_(n+1-i). Such a path is determined by an ordered list of the m orbit pairs and one chosen representative from each (the first half of P), together with the following terminal condition: for even n the last representative x must satisfy x->tau(x); for odd n it must satisfy x->r. In each orbit exactly one representative satisfies the terminal condition, and all second-half arcs follow automatically from anti-automorphism.

For two distinct orbit pairs A and B, label their two members as 0,1 arbitrarily. Over F2 their 2x2 arc indicator matrix from A to B is
```
X = [[a,b],[1+b,1+a]].
```
Indeed flipping both choices by tau reverses the arc. Its two column sums equal 1+a+b, while its two row sums equal a+b. The B-to-A matrix is J+X^T over F2, so its column sums equal a+b, the complementary value. Define an ordinary tournament Q_tau on the m orbit pairs with A->B iff 1+a+b=1 (column sum one). This is independent of the choice of orbit representatives, since permutations of rows/columns preserve the constant column sum.

For a fixed ordering A_1,...,A_m of orbit pairs, the parity of permissible first-half representative choices is
```
(1,1) X_(A1,A2) ... X_(A(m-1),Am) e,
```
where e is the unit column vector selecting the one terminal-valid representative. The row vector (1,1) is a left eigenvector of every X with scalar its column sum. The final dot product with e is one. Therefore the parity is precisely the product of the Q_tau arc indicators along the orbit order. Summing over all orbit orders gives H(Q_tau) mod2, equal to one by Rédei's classical theorem that every finite tournament has an odd number of directed Hamilton paths (also valid at m=1). Thus **each individual involutive anti-automorphism fixes an odd number of Hamilton orders under paired reversal**. This is the missing local parity argument; it does not merely count anti-automorphisms without tracking paths.

## From the marked lemma to the blue degree

The automorphism group of any tournament has odd order: an involution would interchange some pair and reverse its unique arc; Cauchy's group theorem excludes even group order. If T is self-converse, the group of automorphisms and anti-automorphisms together has twice its automorphism order, with Sylow-2 subgroups of order two. Their nonidentity elements are exactly all involutive anti-automorphisms of T. The number is odd (Sylow's congruence). If T is not self-converse, there are none.

A grid-reflection-fixed tiling along the fixed backbone is exactly a tournament admitting the order-reversing anti-involution of that backbone. For a given T, each directed Hamilton order gives a fixed-backbone tiling; two orders produce the same labeled tiling exactly when related by an automorphism of T. The action on full orders is free, so divide the number of symmetric orders by |Aut T| (odd) to count the distinct grid-symmetric tilings in its isomorphism class. A symmetric order defines a UNIQUE order-reversing anti-involution. Thus the numerator is the sum, over all involutive anti-automorphisms tau, of the odd count from the marked lemma. It is odd for a self-converse class, zero otherwise. Dividing by the odd automorphism order preserves parity.

Finally each grid-symmetric tiling is the half-edge of exactly one blue complement line, because flipping all free tile bits commutes with grid reflection and has no fixed tiling for n>=3. Thus the blue degree equals the number of grid-symmetric tilings in the node, counting two when both endpoints land in the same node. A self-converse class is a singleton in the true-converse merge, so no further doubling occurs. This proves the statement.

## Independent direct replay and scope

The source's computed blue/black counts through n=7 are consistent with the theorem. The proof is exact for both finite parities, including the odd fixed center and even central pair. It does not say the number of unweighted adjacent blue classes is odd: repeated lines and loop half-edges must retain their multiplicities. Together with S675 black pairing it supplies an unconditional all-order proof of the corrected complement-line boundary pattern. It is not a theorem identifying tournament classes with degree-even graphs, nor an extension of Glazer's qualitative P5 representation. The only external mathematical ingredient is the classical Rédei parity theorem, plus finite Sylow theory.

Archive lenses: [S670 path-forgetting quotient](https://github.com/eliottcassidy2000/each-problem/commit/89f309f1fab2f3989fd7e4d9d685e7d8069e9b08), [S674b Hamilton-path gauge count](https://github.com/eliottcassidy2000/each-problem/commit/38f08a020f6aeb77840f3be7865792460a8f7e95), [S673b fixed-point stabilizer selector](https://github.com/eliottcassidy2000/each-problem/commit/3b30c3b33187f7c0fe34f5ceff35b0e4cd560589). The old anti-automorphism Burnside source [S189](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738) counts actual anti-actions; here the path parity of each marked action is the specifically missing datum.
