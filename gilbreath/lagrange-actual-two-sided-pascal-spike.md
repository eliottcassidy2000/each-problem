# A real and modular Pascal spike inside consecutive prime gaps

Let G₀ be the consecutive odd-prime half-gaps and G_{j+1}(i)=|G_j(i+1)−G_j(i)|. This note derives an interior pattern theorem from [Banks, Freiberg & Maynard, Thm 4.3(i), with (4.8)–(4.9)](https://arxiv.org/pdf/1404.5094#page=10). Unlike the [two extreme sign chambers](https://github.com/eliottcassidy2000/each-problem/commit/2acebeb1acebdebcca374cfef8e4c3cd66df6c44) and the [external-flank argument](https://github.com/eliottcassidy2000/each-problem/commit/1b75e7c1156b00f7486a06131e4939186a2a4dcd), the method forces a dominant gap with a prescribed number of genuine prime neighbors **on both sides**. We use dyadic intervals, not the previous short-interval conclusion.

## Result

Fix r≥1. In every sufficiently large [X,2X] there are 2r+1 consecutive half-gaps g_{−r},…,g_r, all supporting primes in the interval, such that, writing A=g₀:

1. All other gaps are O_r(A/T). We can require **every left gap larger than every right gap**, or the reverse.
2. There is an integer divisor L common to the gaps such that A/L ≡ 1 mod T and all other g_i/L ≡ 0 mod T.
3. For either prescribed ordering, these windows have full polynomial evaluation rank in their 2r+1 raw gap coordinates up to degree c_r T, for a positive constant c_r. In particular this is not just one isolated shape.

Take m sufficiently large with m+1>1+r d, where B=8m+1, d=⌈log₂ B⌉. Take T the largest power of two ≤ (log X/log log X)^(1/(2B+d+1)). The proof also works with an arbitrary integer T tending to infinity under the same ceiling. All constants are for fixed r and fixed auxiliary sieve parameters.

**Exact fold consequence.** In the whole finite triangle on this bank write ε_{j,i}=binom(j,−i) mod 2 in {0,1}, using zero outside the binomial range. Then simultaneously

    G_j(i)/A = ε_{j,i} + O_r(1/T),      G_j(i)/L ≡ ε_{j,i} mod T.

Here i is relative to the chosen center and the cell must fit in the bank. The first statement follows from the factor-2 sup-norm Lipschitz bound per row and the fact that absolute difference on bits is XOR. Now in any hot/cold comparison the hot entry is actually larger. Equal bits give zero residue on subtraction in either order, different bits give +1 after taking the absolute value. Induction proves the second assertion, not merely a parity projection. For dyadic T this fixes a growing number of binary digits **after division by L**, which can vary with the window. This is an actual size-and-congruence version of the [adjacent XOR rule](https://github.com/eliottcassidy2000/math/blob/309ede45da29d02478a7f5af39f92f02d4ffb95a/research/elementary-wolfram-rules-exact-gilbreath-parity-quotients.md), not an arbitrary prime parity prescription.

## Guarded partition sieve

Fix a sufficiently large multiple k of (8m+1)(8m²+8m) as in the cited theorem, and P the product of primes through k. We can use any k ordered nonnegative offsets h_i, all multiples of 2P, of maximum H=o(log X/log log X). They are admissible: up to k they occupy one class, above k they cannot exhaust the residues. Partition them in order into B equally sized packets. Supply the second equal partition in the theorem arbitrarily.

Here are details ensuring that the sieve's selected sites really are consecutive. Use N=⌊X⌋, w=ε log N and W as in (4.15). All prime factors of nonzero offset differences are ≤w for large X. The discarded exceptional factor is at most one prime. For each omitted integer s in [0,H] assign its own prime p in (w/2,w] dividing W and require n≡−s mod p. There are ≫_ε log X/log log X primes available by the prime number theorem. None of these assignments kills a tuple site, since p>H. Reserve one more such prime to exclude all n in (2N−H,2N] as well as the k forbidden residues −h_i; there are fewer than p forbidden choices. At every remaining prime of W use admissibility. CRT now supplies the required b of (4.19). Theorem 4.3(i) gives n in (N,2N] in this class, with at least m+1 packets containing a prime hit (indeed a singleton). We allow arbitrary hits in the other packets. No omitted site can be prime, since it has its assigned smaller divisor. Thus all hits listed in order are consecutive primes contained in [X,2X].

## Two scales on the same binary tree

Recursively split the ordered B packets into balanced contiguous halves until single packets, obtaining a binary tree of depth ≤d. Assign the 2B−1 nodes the exponents 2B,2B−1,…,2 in preorder, visiting the left child first. For neighboring offsets numbered i and i+1, let a_i be the exponent of their packets' lowest common ancestor, using the leaf itself within a packet. Put S₁=0 and S_{i+1}=S_i+T^{a_i}.

For packet v let R(v) be the sum of T^s over the right turns on its path, with root decision numbered s=0. For arbitrary independent digits z_i in {0,…,T−1} use

    h_i = 2P [ T^d (S_i + z_i) + R(packet(i)) ].

These are strictly increasing, since neighboring S increments are ≥T² and 0≤R<T^d. The maximum is O_k(T^(2B+d)), which fits the guard. Between two sites the largest intervening exponent is that of their common ancestor. Thus their half-distance lies between (P/2)T^(d+a) and 2kP T^(d+a) for large T, where a is this exponent.

Some internal node has at least r+1 occupied packets in each child: otherwise follow the heavier child each time, losing at most r occupied packets per level and ending with at most one, contrary to m+1>1+r d. Take the last r+1 prime hits in its left child and first r+1 in its right. They form one consecutive window. The crossing gap dominates every other by a factor ≫_k T. Every left internal gap dominates every right internal one by the same reasoning. Visiting right children first for exponent assignment reverses only the latter comparison. If the branching decision is at depth s, the lower s digits of R agree, the s-th digit changes by +1 across the split and is constant within either side. This gives precisely L=P T^s. No assertion about the other digits is needed.

For the rank claim fix a nonzero polynomial of degree D in the gaps. For each possible selection of 2r+2 sites its pullback in the independent z_i is nonzero: the map to the successive half-differences is affine surjective over the reals. A nonzero polynomial of total degree D has at most D T^(k−1) zeros on this grid by univariate induction. Thus if binom(k,2r+2)D<T one digit choice avoids zero for *every* selection. Apply the guarded sieve to that choice. This also works against a polynomial fitted after seeing all the windows.

## Six sign chambers and all quadratic identities at width three

Write (x,y,z) for three gaps, a=y−x, b=z−y, u=|a|, v=|b|, t=|v−u|. Label chambers by the signs of (a,b,v−u). At r=1 the new peaks are (+,−,+) and (+,−,−). Together with the four previous chambers (+,+,+), (−,+,+), (−,+,−), (−,−,−) we get, for each fixed D in every sufficiently large dyadic interval, the exact degree-≤D rank on these six chambers:

    binom(D+3,3)+3 binom(D+2,3)+3 binom(D+1,3)−binom(D,3).

The rank even holds for D growing like a small power of log X/log log X. To see this independently for the four old chambers take m≥64 in the sieve and replace the offsets by 2P(S_i+z_i) with S increments T² through T^k in strictly increasing order (or decreasing). Any four hits give the extreme chamber in the chosen direction. For a valley partition the B packets into 16 contiguous groups as equally as possible. Give internal increments strictly decreasing exponents and put all 15 intergroup exponents above them, again using 2 through k. At least two groups have ≥3 occupied packets: otherwise at most ⌈B/16⌉+30<m+1 are occupied. Take the last three hits of the earlier such group, then the next hit. Its three gaps satisfy y<x<z. Reflect the construction for the opposite valley. The same grid proof works, decreasing the common exponent of T to 1/(k+2B+d+1) if needed.

For the formula, use A₀=ℝ[y,a,b]. First divide by the three monic equations

    u²=a²,   v²=b²,   t²=(v−u)².

The quotient is free over A₀ on the eight squarefree products of u,v,t. Write a representative P+tQ with P,Q multilinear in u,v. For opposite signs of a,b both branches of t are tested, so P and Q separately vanish under (u,v)=(a,−b),(−a,b). Such multilinear forms are exactly the A₀-span of (a+u)(b+v) and (a−u)(b−v): equate coefficients to get P₀=ab P_{uv} and aP_u=bP_v, and likewise for Q. On both equal-sign chambers retained here t=b−a. Thus P=−(b−a)Q, since evaluating at (a,b) and (−a,−b) separates the two remaining basis vectors. This removes two free degree-three generators. The Hilbert series is (1+3s+3s²−s³)/(1−s)³, giving the displayed cumulative rank.

**Checks.** On a synthetic test with m=128, two sites per packet and 129 randomly occupied packets, I tested r=1,…,8 with both preorder directions and T=2^32 or 3^20. All 610 qualifying splits across those trials gave the claimed side ordering, and rounding each normalized cell to the nearest integer agreed with the exact scaled residue and the Pascal bit. This tests the tree only, not BFM. Evaluating monomials mod 1009 on triples x,y,z in 1,…,15 with those six strict sign patterns gives ranks 7,25,61,121 at D=1,2,3,4. These are checks of the algebra, not the sieve. At degree two, 25 is also the exact unrestricted rank: the three displayed quadratic relations already cut 28 monomials down to at most 25. Thus on genuine consecutive-prime windows in every large dyadic interval **there are no other independent degree-two relations**. At degree three this six-chamber proof still misses the other two monotone chambers. None of this proves a leading-wall result for Gilbreath, controls increasing depth uniformly, or gives a maximal prime-gap estimate.
