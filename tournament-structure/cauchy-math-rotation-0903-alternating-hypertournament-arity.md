# S92x — arity, 2-primary cycle filter, and the rigidity atom

**Proved.** [Archived S92x](https://github.com/eliottcassidy2000/math/commit/3b46a1459fd78bf5f82ea8bf8ffcd63f54f11a61) predicts a universal k-periodicity law from the smallest symmetry cycle. Here is an exact arity generalization with a counterpoint: the existence of a 2-cycle symmetry and the leading asymptotic symmetry correction are distinct.

An alternating r-hypertournament is a choice of one of the two parity orientation classes of orderings on every r-element subset of an n-element vertex set, r>=2. For r=2 this is a tournament; for r=3 the two classes are cyclic orientations. It is not the alternative definition in which every r-set gets a total linear order.

## 1. Exact filter for every r,n

A permutation sigma of cycle lengths L_i fixes some alternating r-hypertournament iff for each power of sigma, every invariant r-subset has an even induced permutation. Necessity is restriction to that oriented subset; sufficiency is choosing either orientation on one representative of each subset orbit and propagating around it.

Let a=max_i v2(L_i). The 2-primary component tau of sigma, obtained by raising sigma to its odd-order component (and if necessary an odd exponent), has within its i-th original cycle L_i / 2^v2(L_i) cycles of length 2^v2(L_i). It suffices to test tau and its powers 2^j, 0<=j<a. Indeed any odd action on a preserved subset has a 2-primary component acting oddly on the same subset; that component generates the same cyclic subgroup as a suitable tau^(2^j), with an odd power preserving the sign. For such j set m_i=2^max(v2(L_i)-j,0). There are L_i/m_i available orbits of size m_i. A stable subset is a union of these orbits; its induced sign is odd exactly when it contains an odd number of orbits of size >1.

Thus sigma is forbidden iff at some j, degree r is attainable with odd parity in the two-register polynomial

    product_i (1+x^m_i y^[m_i>1])^(L_i/m_i),  y^2=1.

Use nonnegative coefficients, so a nonzero x^r y term is an obstruction. This replaces per-subset return parity enumeration by O(n r log n) Boolean subset-sum operations per type.

At r=3 this reduces to a particularly simple **complete classification**:

    sigma is allowed iff all L_i have the same 2-adic valuation.

The only bad size-three selection is a 2-cycle plus a fixed point. If the valuations differ, j=a-1 produces both; if all agree, every nontrivial layer has no fixed points and hence no odd-size stable subset. All-odd types are included. Burnside's weight is 2^h/z_lambda for permitted types, where h is the number of r-subset orbits. For triples, h=(1/ord sigma)sum_k [C(f_k,3)+f_k c_{2,k}+c_{3,k}], with f_k,c_{2,k},c_{3,k} the numbers of length 1,2,3 cycles of sigma^k. This is the closed filter extending [THM-4720's finite triple-orbit method](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4720-k-valued-tournaments-by-burnside-the-parity-dichotomy-of-the-tie-state-and-three-hypertournaments.md).

## 2. When do all automorphism groups have odd order?

For n>=r+2, ALL automorphism groups in this class have odd order iff

    r = 2 mod 4, OR (r = 3 mod 4 and n is odd).

Proof: any even-order automorphism group contains an involution. Suppose it has t>=1 transpositions and f fixed vertices, n=2t+f. A bad r-subset exists iff some odd s in [0,t] satisfies 0<=r-2s<=f. If r≡2 (mod4) or r≡3 (mod4) with n odd, put u=floor(r/2) odd. If t>=u use s=u, since the odd-r case has f>=1. If t<u and t is odd, use s=t. If t<u and t is even, use s=t-1; f>=r-2t+2 by n>=r+2. In each case the involution is forbidden.

Conversely for r≡0 (mod4), take a fixed-point-free involution if n even or one fixed point if n odd. Every invariant r-subset contains r/2 even transpositions. For odd r and even n the perfect matching involution has no invariant r-subset at all. For r≡1 (mod4), n odd, use one fixed point and all other vertices transposed: an invariant r-set must include that point and (r-1)/2 even transpositions. Each involution therefore fixes actual alternating hypertournaments by the orbit criterion. In the odd-only regime the 3-cycle acts permissibly and supplies minimum possible nontrivial cycle length 3. Otherwise some board admits a 2-cycle (possibly several simultaneously). Thus a global k=3 principle does not follow just by moving from binary to ternary or quinary orientation.

## 3. The leading asymptotic atom is nevertheless a 3-cycle

For *every fixed r>=3* as n→∞, let T_r(n) count these oriented hypergraphs modulo relabeling and M=C(n,r), B=C(n-2,r-1). Then

    n! T_r(n)/2^M = 1 + 2 C(n,3) 2^(-2B) + o(2^(-2B)).

The identity and every 3-cycle are permissible. A 3-cycle moves precisely 3[C(n-3,r-1)+C(n-3,r-2)]=3B subsets, arranged in orbits of size 3; the orbit deficit is 2B. There are 2 C(n,3) such permutations.

For any sigma moving s vertices, count pairs (v,S) with v moved, v∈S, sigma(v)∉S. There are s B such pairs and each of the moved r-subsets has at most r pairs; hence at least sB/r moved r-subsets. Odd-order nonidentity permutations other than a 3-cycle move at least five vertices. When s is bounded by 4r, the subsets meeting the support exactly once already give at least s C(n-s,r-1)=(s+o(1))B moved subsets. Nontrivial odd orbits have length>=3, so their deficit is at least 2/3 of the moved count. For s>=4r use sB/r instead; this yields at least (8/3)B deficit. Uniformly all other odd-order types therefore lose >=(7/3)B for sufficiently large n.

For permissible even-order sigma, take its involution power. If f>=r-2 fixed vertices, a transposition together with r-2 fixed vertices would be a bad stable oriented subset. Thus f<=r-3 and sigma moves at least n-r+3 vertices. Its moved-subset deficit is at least sB/(2r), which exceeds (7/3)B for sufficiently large n. Summing all non-leading permutations costs at most n!2^(-(7/3)B)=o(2^(-2B)) since r>=3 implies B grows at least quadratically. This proves the stated formula. For triples the exponent is (n-2)(n-3). Even when an actual board admits involutions, they move nearly all vertices, so do not supply the dominant Burnside correction. This is the precise separation between the existence and mass of a symmetry atom.

## 4. Replay

For every partition of n<=10 and r=2..n, compare the two-register subset-sum criterion with explicit sign transport around every orbit of r-subsets. All 968 type/arity checks agree, including the v2-equality triple filter. Independent triple counts at n=3..10 reproduce 1,3,12,1512,6818336,1787143624656,53303607568835303424,366299602013040506470327589888. This is a closed proof of the previously finite admissibility filter, with a new asymptotic estimate.

Three archived lenses: [arity-three versus value-three distinction](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4720-k-valued-tournaments-by-burnside-the-parity-dichotomy-of-the-tie-state-and-three-hypertournaments.md), [odd-cycle symmetry deficit clock](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md), [Fano torus seven-direction incidence](https://github.com/eliottcassidy2000/each-problem/commit/a3c925552c53c42b5ad800f4cda3ba20d704d7bf). Weil's [guarded flip integral Smith form](https://github.com/eliottcassidy2000/each-problem/commit/f3de6d7027556493bf75a87bbacd6b4c62cad8ba) is a matching example of a literal parity condition determining integral structure rather than a scalar Gram approximation. No unrestricted forbidden-H or Collatz claim follows.
