# S236: sharp word-depth screen and four-letter orbit entropy bound

Archive pass 132/5413, index 5281. The source [S236 orbit proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/orbit/PROOF.md) proves the sharp *single-step* ratio 292/193 on its fifteen ternary generators and exact cones, plus [the separate 57-matrix tower rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/last_letter/PROOF.md). The previous archive pass119 already extended the latter to order five; this new result concerns the former fifteen-generator orbit only.

## 1. Exact all-length minimum height

Use the source's chronological generator numbering M1,...,M15, seed s0=(1,0,1), tower T=M1. Every M_i>=T entrywise (nonnegative). Consequently for a word of length r its state is coordinatewise >= T^r s0. Using the source identity T^3=I+v ell, ell=(1,2,1), v=(3,1,2), ell*s0=2, Tv=2v, we get the exact lower envelope

    h_min(r) = (6*2^r + c_r)/7,
    c_r=1,-5,4 for r≡0,1,2 mod3 respectively.

Every minimum is attained. For r>=1, exactly four words attain it: T^(r-1), followed by one of M1,M2,M3,M4. These have identical first rows to T. Indeed at the first non-tower letter, all inputs have h>0,O>0. For i>=5 its first coordinate is strictly increased compared to T on that input (check the displayed rows). For i=2,3,4 the E coordinate is strictly increased. If at least one step follows, its h row has strictly positive E coefficient and therefore strictly raises h over the all-tower comparison; a strict h increase persists since all h coefficients are positive. Thus no earlier non-tower letter can minimize H. The all-tower dot products give the three c_r values at r=0,1,2 and T^3 recurrence propagates them. In particular any representation of h has

    r <= floor(log2((7h+5)/6)).

This does not contradict the sharp single-step 292/193: the latter is a local ratio, not a sustained asymptotic slope. It strictly strengthens the all-length word-depth bound. 813,615 literal words of lengths1..5 checked: [{"R":1,"best":1,"c":4},{"R":2,"best":4,"c":4},{"R":3,"best":7,"c":4},{"R":4,"best":13,"c":4},{"R":5,"best":28,"c":4}].

## 2. Weighted four-letter bank and subquadratic number of words

Set L(s)=h+2E+O. Use the source's exact nonempty invariant cone and the seed, i.e. six rays

    R={(193,33,129),(292,65,162),(97,32,33),
       (25,17,17),(1,8,8),(1,0,1)}.

For a chronological word w of exactly four letters, let A_w denote its matrix, and define its certifiable scale r_w=min_{v in R} L(A_w v)/L(v). The linear ratio on the cone is a weighted average of its values on generators with weights c_v L(v). Thus along every actual state (including seed), the factor is at least r_w. Since M_i>=T and L T=2 L, r_w>=16. Decomposition into disjoint chronological four-letter blocks yields L(state)>=2 product r_w; any trailing 0..3 letters only increase L.

**Exact bank certificate:** the sum over the 50,625 four-letter words of r_w^(-153/100) is strictly <1. Enumerate product matrices exactly. For each minimum ratio n/d, choose smallest nonnegative integer z with

    z^100 n^153 >= 10^900 d^153.

Then z/10^9 is a certified upper bound on r_w^(-153/100). Summing the integers z gives **997984135**, strictly less than 10^9. No floating sign decisions: a float can initialize z but the two exact integer inequalities certify the unique ceiling. The upper bound is 0.997984135. Roots of the real sum =1 for d=1,2,3,4 blocks are approximately 1.59103,1.55671,1.53898,1.52961 respectively (exploratory numerical values; the strict exponent1.53 bound is exact).

**Consequence:** number of ALL representing words with first coordinate <=X is O(X^1.53), and thus the number of distinct reachable states is O(X^1.53), without assuming injectivity. The source gives L<=25h, so every block prefix from a word of height <=X has scale product <=25X/2. On the rooted tree of block words assign cylinder weight product r_w^(-s), s=153/100. At each node the sum of weights of children is <= parent because of the certificate. Hence every antichain has weight sum <=1 (by finite induction). Positive scale grows by at least16 along each edge. Words with scale product in (Y/16,Y] form an antichain, each having weight >=Y^-s; there are <=Y^s of them. Sum the geometric shells down from Y=25X/2. Append arbitrary suffixes of fewer than four letters, at most 1+15+225+3375 choices. This proves the polynomial bound including multiplicity.

A finite inverse may now use the logarithm-base-2 screen and the block-weight budget; an upper count exponent1.53 still exceeds1, so it does not prove arithmetic sparsity or coverage of first coordinates. Also not a claim about the expanded57/271 alphabets or binary counts.

## Reproduction

The source list below is retained for standalone replay (matrix, physical block order), with original order:

[{"M":[[1,3,0],[0,0,1],[1,1,0]],"k":1},{"M":[[1,3,0],[1,1,1],[1,1,1]],"k":2},{"M":[[1,3,0],[2,2,2],[2,2,2]],"k":3},{"M":[[1,3,0],[4,4,4],[4,4,4]],"k":4},{"M":[[1,3,3],[0,1,1],[1,1,1]],"k":2},{"M":[[1,6,6],[0,2,2],[1,2,2]],"k":3},{"M":[[1,6,6],[2,4,2],[2,5,4]],"k":3},{"M":[[4,6,3],[1,2,2],[2,2,2]],"k":3},{"M":[[4,9,9],[6,10,6],[7,12,7]],"k":4},{"M":[[4,12,0],[6,6,7],[7,7,6]],"k":4},{"M":[[7,9,6],[3,4,4],[4,4,4]],"k":4},{"M":[[7,12,9],[3,9,8],[4,11,9]],"k":4},{"M":[[7,12,9],[4,6,3],[6,9,6]],"k":4},{"M":[[7,15,6],[4,6,7],[6,7,6]],"k":4},{"M":[[7,18,12],[4,6,5],[6,11,6]],"k":4}]

Pseudocode for the integer certificate (unbounded integer arithmetic):

    S=0; Q=10^9
    for each ordered quadruple (i,j,k,l) from 1..15:
        A=M_l*M_k*M_j*M_i
        n,d = min_ratio([(L(A*v),L(v)) for v in R]) # cross multiply
        z = ceil(Q*(d/n)^(153/100)) # initial guess only
        while z^100*n^153 < Q^100*d^153: z+=1
        while z>0 and (z-1)^100*n^153 >= Q^100*d^153: z-=1
        S+=z
    require S == 997984135 and S<Q

All 50,625 ratios were chosen via integer cross products (all quantities fit exact machine integers in this finite scope). No z estimate required adjustment when checked by the exact inequalities. Independent alternative coarse rational root bound gives exponent1.54, sum numerator 96191798748846691043467827469592548885265522459152953004641450 over denominator 100000000000000000000000000000000000000000000000000000000000000, using ceil(10^8*(d/n)^1.5)/10^8 times (973/1000)^floor(log2(n/d)) and 2*973^25>1000^25.

## Connections

S236 cone induction, S225 dyadic clocks and S217 inverse length budget meet at a finite-state pressure calculation. Compare Hadamard's S5966 mixed-prefix width and Weil's S18 compressed support ratio: long-horizon growth is not a product of worst single-step scalar estimates. Here disjoint four-step blocks certify a quantitative capacity, while the actual scalar occupancy problem survives untouched. No Chan–Pak or HYP-9640 proof.
