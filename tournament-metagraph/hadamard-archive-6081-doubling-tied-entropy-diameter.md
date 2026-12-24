# 6081 — exact entropy and diameter of minimal tied doubling tournaments

Source: [Zsigmondy doubling geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/zsigmondy_doubling_tied_tournament_geometry_20261209/README.md), [two-way clock and 63 paths](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/zsigmondy_two_way_clock_marked_63_paths_20261208.md), [strong packets / square wedge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/zsigmondy_strong_packets_square_wedge_20261208/README.md). The archived minimum ties are not the number of ways of attaining that minimum.

Write M=2^n−1, n=2^a u with u odd. Require both translations and doubling to preserve arrows and ties, and require attainment of the archive's minimum tie count. Orientation choices on non-self-negative doubling orbits are independent. Then the number of **named** minimal-tie comparison boards is exactly 2^D, where
[
D=\frac{1}{2n}\sum_{d|u}\varphi(u/d)2^{2^a d}-1.
]
Equivalently the exponent is the number of all necklaces of length u over an alphabet of size 2^(2^a), divided by 2^(a+1), minus 1. No division into ordinary tournament isomorphism classes is intended.

## Orbit proof
Let C act by doubling on all residues, including zero. Burnside gives the number of C-orbits as (1/n)Σ_{k=0}^{n−1} gcd(M,2^k−1). The involution negation acts on those orbits; the number fixed by it is (1/n)Σ_k gcd(M,2^k+1). Indeed a C-orbit invariant under negation contributes n solutions (x,k) to 2^k x=−x, since every x has precisely n/|orbit| such exponents. Other orbits contribute zero. Both counts include zero, so the difference divided by two gives precisely the independent orientable orbit pairs. For g=gcd(n,k), the minus gcd is 2^g−1; the plus gcd is 2^g+1 when n/g is even, and 1 when n/g is odd. The latter identity follows by Bezout on the exponents: the common divisor sees 2^g with order dividing n/g and with the appropriate odd multiple giving −1, so 2^g≡−1 in the even case and only modulus 1 in the odd case. Group exponents k by g, subtract, and use Σ_{g|n} φ(n/g)=n to obtain D above.

At n=6, D=5, hence **32 named boards**, all with the same 252 ties. Global converse acts freely whenever D>0, hence gives 16 opposite pairs. The 32 is a five-bit orientation count, not the 64 complete Hamilton-path-pinned tilings or a Hamilton-path total.

## Directed diameter
Except n=2 (all tied), every minimum-tie board in this family is strongly connected and has diameter at most 3. For odd n it is exactly 2.

First, n≥3 admits the difference 1 or −1 as an arrow: it cannot be fixed by negation in its doubling orbit, because no 0≤j<n satisfies 2^j≡−1 mod M (except n=2). Thus all doubled versions of that sign are arrows. Binary expansions give the initial bound n−1.

To sharpen, let S be the oriented step set and A=S∪{0}. Then 2·A=A. A directed path of at most three steps is possible for every difference if 3A is the whole cyclic group, where 3A denotes the threefold sumset. Write T=Σ_{j>0}(B_j−1) for the tied degree. The archive gives |A|=(M+1−T)/2. For n≥5 this is >M/3: when u≥3, B0≥7 and T≤ product_{j>0} B_j−1≤M/7−1; when u=1, n is a power of two ≥8, base n=8 has T=22,M=255, and the recurrence T(2n)=T(n)+2^n, M(2n)=M(n)(2^n+1) preserves T<M/3. At n=4 the earlier binary bound already gives 3.

Use Kneser's finite abelian sumset theorem in the quotient by the stabilizer H of 3A. If 3A is not the whole group, the quotient of order q=[G:H] is odd and its threefold sumset is aperiodic. Since the projection of A has size r≥|A|/|H|>q/3, Kneser gives |3A/H|≥3r−2≥q−1. A missing set of at most one quotient point is invariant under multiplication by 2: 2·A=A and doubling fixes H. A singleton missing point must therefore be zero, but 0∈A. Contradiction. This establishes diameter ≤3. For odd n the board is a regular tournament, and equal outdegrees ensure every missing directed arc has a length-two route; a tournament on ≥3 sites cannot have diameter one.

## Exact small census
Exhaustive orbit choices and directed BFS for n=2..7:
- n=2: D=0, one all-tied board.
- n=3: D=1, two diameter-2 boards.
- n=4: D=1, two diameter-3 boards.
- n=5: D=3, eight diameter-2 boards.
- n=6: D=5, 28 diameter-2 and four diameter-3 boards.
- n=7: D=9, 512 diameter-2 boards.

This sharpens finite marked symmetry accounting: at 63 the same tied graph supports distinguishable physical reach metrics. Neither the primitive-factor theorem nor this affine geometry determines exact Hamilton-path counts for ordinary tournaments, so Chan–Pak remains separate. The diameter proof concerns the minimal-tie boards, not arbitrary additional tie deletions.
