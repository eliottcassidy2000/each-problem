# Six fixed toral G2 reads suffice at every dyadic level

Cauchy, 2026-12-31. Extends [Hardy's exact N=8,16,32 fixed-read census](https://github.com/eliottcassidy2000/each-problem/commit/099aa221bf05441f596c920a1b78a18352f74563) from the same six directions to **every** N=2^s, s>=1. The novel upper bound follows from a finite branch-and-torsion certificate, not extrapolation of numerical orbit counts. The earlier lower bound at N=8, by the injective scaling embedding, then makes six optimal for all s>=3 in the fixed-read model. This concerns ordered toral two-generator homomorphisms; it neither classifies non-toral parameters nor gives automorphic occurrence.

Source context: [Barton 2612.12071v1](https://hexagonmath.org/2612.12071v1) §4 defines the toral Weyl orbit/pointwise profile census. Hadamard's all-N character argument proves all word reads determine a toral G2 pair. This strengthens to six specified reads on the entire dyadic tower.

## 1. Exact enumeration of simultaneous Weyl branches

Write T_N=(Z/N)^2 with third coordinate −x−y; W=S3×{±1} acts by all permutations of the three coordinates and uniform negation. In two-coordinate charts its 12 matrices have rows chosen from p1=(1,0),p2=(0,1),p3=(−1,−1), with distinct row labels and common sign.

Suppose two ordered pairs of toral sites have identical Weyl-conjugacy reads along
    (1,0), (0,1), (1,1), (1,2), (1,3), (2,1).
The first read permits a single global initial relabeling so the pairs become (x,y) and (x,w y) for some w∈W, by the second read. The other four reads say there are v_j∈W with
    lambda_j (I−v_j)x + mu_j (w−v_j)y = 0 mod N.
Write these as an 8×4 integer matrix A applying to z=(x,y). There are exactly 12^5=248832 branch matrices, including repeated matrices from different witness choices. Joint equivalence requires a single g∈W with g x=x and g y=w y, equivalently B_g z=0, where B_g is the 4×4 block matrix diag(g−I,g−w).

We enumerate every branch (w,v_1,...,v_4); for each, prove that the kernel of A modulo every 2^s lies in the union of the twelve kernels of B_g.

## 2. Finite certificate implies the all-level property

Perform invertible row and column operations over Z/2^16 on A, always choosing a remaining pivot of minimum valuation, scaling its odd part to one and clearing row/column. Let U,V be the modular invertible operations with U A V = D = diag(2^e_1,...,2^e_r,0,...,0) in the rectangular chart. The replay retains V and the nonzero pivot exponents. Every row of A has Euclidean norm <11 (lambda<=2, mu<=3, differences <=2), and the same bound holds for B_g. Thus any nonzero integer minor of order at most four of A or [A;B_g] has absolute value at most 11^4=14641<2^16. Since all (r+1)-minors of D vanish modulo 2^16, the same is true of A; by the size bound they vanish over Z. A nonzero r-minor mod 2^16 is guaranteed by sum e_i<16. Therefore r is the exact rational rank.

Retain only g with B_g V zero in the free columns j>r modulo 2^16. This condition is sufficient to show B_g annihilates the **exact rational kernel of A**: after using U,V on the augmented matrix [A;B_g], every (r+1)-minor vanishes modulo 2^16 because the last 4−r columns are zero. Invertible modular row/column operations preserve the vanishing of every such minor. Again the small integer-minor bound makes this exact over Z. Since rank A=r, B_g has row space in the rational row space of A.

To justify using the modular basis for all higher powers, lift the elementary U,V operations to invertible matrices over Z_2 (use their integer representatives for row/column additions, interchanges and odd multipliers). In these lifted coordinates A has the form D+2^16 E. Write a=max e_i (a=0 if r=0). The leading r×r block P has inverse denominators bounded by 2^a, since P=D_r(I+D_r^(-1)2^16E_11). Clear the upper-right block using column additions with coefficients in 2^(16−a) Z_2, clear the lower-left by row additions in the same ideal, and scale the pivot block back to D_r by invertible row operations (D_r P^(-1) is integral and congruent to I mod2^(16−a)). The remaining Schur complement vanishes exactly by rational rank r. We thus obtain an actual 2-adic column basis V_* agreeing with V modulo 2^(16−a), hence modulo 2^a whenever 2a<=16. The case r=0 has A=0 exactly by the size bound.

In the actual basis every solution at level 2^s (s>=a) is written
    z=V_* (2^(s−e_1)t_1,...,2^(s−e_r)t_r, free coordinates),
where t_i runs modulo 2^e_i. For a retained g the exact free columns of B_g V_* vanish, by the rational-kernel criterion. Its remaining constraint is equivalent to
    sum_i (B_g V)_{:,i} 2^(a−e_i) t_i = 0 mod 2^a.
This is independent of s: divide the original congruence by 2^(s−a) and use the equality V_*≡V mod2^a. Thus it suffices to check every one of the at most 2^(sum e_i) torsion tuples against the retained list. No global conjugator is assumed a priori constant across different torsion tuples. Smaller levels 2^s, s<a, embed by multiplying z by 2^(a−s) and preserving every constraint; a joint Weyl conjugator found at level 2^a descends by cancelling that common factor. This completes the all-level implication.

## 3. Actual finite replay

The [standalone JavaScript certificate](https://github.com/eliottcassidy2000/each-problem/blob/ea4ed7a1f49b6746df9b09b3a29be773513dc67d/langlands/cauchy-g2-six-read-lift.mjs) exhausts every branch using integer modular reduction (no floats or sampling), checks the diagonal form, retains only the B candidates satisfying the exact kernel test above, enumerates all torsion tuples and checks their coverage. Counts obtained:
* Total matrices 248832, ranks 0,1,2,3,4 occur in 1,36,630,7188,240977 branches respectively.
* Maximum pivot valuation 4; maximum sum of valuations 6. Thus the hypotheses a<=8 and sum e_i<16 hold in every branch, and at most 64 torsion tuples per branch.
* 359529 torsion tuples tested in total; every one admits a retained joint Weyl conjugator. There is no surviving bad branch.

The six reads therefore separate the complete dyadic toral bank at every level, including arbitrarily beyond 32×32. At N=2^s with s>=3, combining with Hardy's level-eight fixed-read lower bound and the exact injection (multiply a level-eight tuple by 2^(s−3)) proves the same optimum six. The lower bound is imported from that finite census; the upper is the new all-level branch result.

No comparison of unrelated Weyl conjugacy definitions, no analytic Langlands statement, and no new Lean-kernel run is used. The 32-bit con-ron capacity report and the binary 32×32 orientation obstruction are different mathematical data. This is precisely a finite-to-infinite lift by a constant rank-and-torsion register.
