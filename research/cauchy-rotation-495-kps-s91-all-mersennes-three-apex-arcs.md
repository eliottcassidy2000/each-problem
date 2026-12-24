# S91: every Mersenne above seven via three marked apex arcs

Rotation 495. Historical [S91 code](https://github.com/eliottcassidy2000/math/commit/d47bce8bf534f5130898890af82c312165b8bd60) and [close](https://github.com/eliottcassidy2000/math/commit/a3edd35acafad541fe5e3bfab1f8e82563e03080) focus on the Mersenne forbidden count 7 and the escape 63. We extend the [previous exact chartable one-apex grammar](https://github.com/eliottcassidy2000/each-problem/commit/c4a9f0b77d6b51280264b2fece56cb0d0c8622f2), which realizes only even Mersenne exponents beyond 3. We do not identify numerical coincidences or the hard-coded asymptotic e as proofs of unrestricted extremality.

## Theorem

Take an L-site transitive body indexed 0,...,L−1, and add an apex v. The set S of body vertices beaten by v contains 0 and omits L−1 exactly when the whole extension is strong. (Otherwise remove the exterior singleton SCC prefixes/suffixes, preserving the count; if no inversion, the board is transitive.) Define M_m=2^m−1.

For every m>=4, M_m is the Hamilton path count of a strong one-apex extension with L=m+1, total order m+2, and apex outdegree three. This order is smallest within all extensions of a transitive body by one vertex. For m>=5 the smallest apex outdegree in that class is exactly three. In the strong degree-three frame the realization is unique as a bit word: for total order N=L+1,
- N=2r even (r>=3): S={0,r−1,r};
- N=2r+1 odd (r>=3): S={0,r−1,r+1}.

The even-order pattern is chartable (four runs); the odd-order pattern has six runs, the first necessary escape from the four-run chart grammar. In particular every Mersenne prime other than 7 occurs in the one-apex family, including 3; the odd exponent construction is not chartable. These results do not establish minimum order without the transitive-deletion restriction.

## Proof

A Hamilton path has the body subsets before and after the apex in their unique ascending orders. Choose the subset before the apex; it is legal iff its last member beats v and the first member of its complement loses to v, whenever those boundary members exist. Equivalently, from the [archived exact binary read](https://github.com/eliottcassidy2000/math/commit/98bdd4440a072e1b2adeb4c795ca74ab3314f5cf), H=1+f+sum_{j in S,i notin S,j<i}2^(i−j−1), where f counts adjacent falls from S to its complement.

For degree three S={0,a,b}, 1<=a<b<=L−2. Put delta=1[a>1]+1[b>a+1]. Each j contributes the full geometric sum to the right minus later members of S. Since f=1+delta, this gives
H=2^(L−1)+2^(L−a−1)+2^(L−b−1)−2^(a−1)−2^(b−1)−2^(b−a−1)+delta−1.
The sum of the three subtracted powers is <=2^(L−2) (each <=2^(L−4),2^(L−3),2^(L−4) respectively), hence H>2^(L−2). Also H<2^L−1 for L>=3: the subsets {0} and all sites except L−1 are both illegal before-apex subsets, and distinct. Thus any Mersenne in this frame is exactly 2^(L−1)−1.

The condition reduces to
2^(L−a−1)+2^(L−b−1)=2^(a−1)+2^(b−1)+2^(b−a−1)−delta.
If a=1,b=2 the RHS is 4, while LHS is at least 6. If a=1,b>=3 the RHS is 3*2^(b−2), two adjacent binary bits, unlike LHS whose gap b−1>=2. For a>=2 and b=a+1 or a+2, the last term cancels delta (1 or 2); uniqueness of distinct binary powers forces a+b=L, giving precisely the displayed patterns. If a=2 and b>=5, the RHS is 5*2^(b−3), with bit gap two, while LHS gap b−2>=3. Finally if a>=3 and b>=a+3, the RHS is 2 mod4. Its LHS forces L−b−1=1, b=L−2. Since a>=3, LHS <=2^(L−4)+2, whereas RHS >=2^(L−3)−2; L>=8 makes the latter strictly greater. This excludes the last case. So the equality is proved at all lengths and uniquely classified.

Degree one S={0} gives H=2^(L−1)+1; the only Mersenne is 3 at L=2. Degree two S={0,a}, a<=L−2 gives H=2^(L−1)+2^(L−a−1)−2^(a−1)+1[a>1]. If a=1 the result is 3*2^(L−2)−1, not Mersenne. Otherwise the same geometric bounds force the only possible Mersenne 2^(L−1)−1, and 2^(a−1)−2^(L−a−1)=2 implies a=3,L=5, H=15. Therefore no smaller degree attains M_m for m>=5. The opposite marked indegree statement follows by converse.

The order bound for M_m, m>=4, follows because for N<m+2 there are at most 2^(N−1) before-apex subsets, and at N=m+1 with a strong board at least two fail. Nonstrong padding reduces to the smaller strong core or H=1, so cannot evade the bound. The display attains it.

## Replay and archive crosswalk

Exact BigInt enumeration of all strong patterns with one, two or three outgoing apex arcs, N=3..120, 273,937 comparisons against the complete classification above. In each case form S, compute f and the weighted inversion sum, then test H & (H+1)==0. The proof covers all lengths independently.

- [One-apex binary clock density obstruction](https://github.com/eliottcassidy2000/math/commit/98bdd4440a072e1b2adeb4c795ca74ab3314f5cf) gives the weighted register and explains why this success on a sparse sequence does not imply a positive-density spectrum.
- [Literal OCF cone memory](https://github.com/eliottcassidy2000/math/commit/7ea0ce88d584982625801dbd9e3ea2febce451c7) shows that a small syllable grammar alone need not track the actual carry; here we use all named positions.
- [Collatz-row fork and one-apex descent obstruction](https://github.com/eliottcassidy2000/math/commit/9749ce1de728a9396970769d07423a363103163c) separates an arithmetic address from physical extension. The explicit three-arc word supplies a physical family, not a general induced-growth move.
- [Peer nondyadic width-two uniform clock](https://github.com/eliottcassidy2000/each-problem/commit/9f20a5de46db573530c2422766ee48a14742f571) similarly uses physical seed patterns rather than integer arithmetic alone; our target lane differs.
- [Atlas rooted size change](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) distinguishes the marked apex outdegree from an unrooted minimum.

The earlier full one-apex *chartable* Mersenne exclusion remains intact: the new odd-exponent pattern has six runs. The new precise targets are the larger degree-four word census and exact fixed-portal reachability from these physical seeds; no unrestricted Chan–Pak, Fermat, or Gilbreath theorem follows.
