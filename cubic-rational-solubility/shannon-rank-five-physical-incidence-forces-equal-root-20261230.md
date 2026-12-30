# Rank-five internal-normal chart: physical incidence forces the equal Cayley root

Scope: the off-X rank-five internal-normal frame, with full-support relation, true four-support internal nodes, smooth contact, nonzero rectangle contrasts, and six ordinary internal torus nodes. This proves the same-root synchronization, not a proof that F(v)=0 or a global rational point.

Inputs: [reciprocal pair products](https://github.com/eliottcassidy2000/each-problem/commit/b327febe1c9fc19aaba7e76615942e5cc5882af5), [torus guard and unique internal coordinate](https://github.com/eliottcassidy2000/each-problem/commit/f71202fee1b99bf6fc279c0e889ab53b727b579a), and [peer's common factor register](https://app.slack.com/archives/C0CR5PHT4LR/p1798633492146359). The latter follows by the balanced row/column sums: with common height mean s, q_pi=6s-sum_i t_i,pi(i), and S=9s, the sums of the three even and three odd q equal S. In cell (i,j), one even q=e and one odd q=o share pi(i)=j; e+o=S-3t_ij and D_complement=e o. All q are nonzero because all three pair-products for an ordinary fourth torus node are nonzero. Every contrast e-o is nonzero: it is, up to sign, a 2x2 height rectangle contrast on the complementary two rows and columns (the two permutations differ by that transposition).

Let w^2=K=product of the six q's. The two common Cayley roots have w=+sqrt K or -sqrt K. In each row or column the actual normalized internal node has coefficients a_ij=1/r_ij with r_ij=w/(e o)-(S-e-o) by the reciprocal decoder. All these r are nonzero by the actual four-support and ordinary torus guards. We prove the row and column choices of w must coincide.

## Physical cross-normal constraint

Fix one cross cell (0,0). Relabel the six permutation factors so the pair-of-factors table is
```
ax  by  cz
cy  az  bx
bz  cx  ay
```
where a+b+c=x+y+z=S, and K=abcxyz. Every cross cell has this form after relabeling. Let H be its physical half-hyperplane, which contains the four cross nodes in its row or column other than itself and the four internal nodes in the other two rows and columns. On the quotient coordinate plus vertical t, write its covector as alpha_i x_i+beta_j y_j+gamma t, and put delta=H(P_00)!=0. Vanishing at the four cross nodes expresses all its other evaluations as
H(P_lk)=-delta+gamma Delta_lk, l,k!=0,
Delta_lk=t_lk-t_l0-t_0k+t_00.
At normalized row-internal node v+sum_k a_lk P_lk, vanishing is therefore
delta (sum_{k!=0}a_lk)=gamma (1+sum_{k!=0}a_lk Delta_lk).
The column equation is identical with the corresponding column coefficients. Thus each bank gives a homogeneous pair of coefficients (N,D), meaning delta D=gamma N; no division by gamma or D is required.

For row l=1, the two cells are az and bx. Their contrasts are y-a and c-x, using 3t=S-e-o. Clearing the nonzero denominators r_11,r_12 gives
N_r(w)=r_11 r_12+(y-a)r_12+(c-x)r_11,
D_r(w)=r_11+r_12.
Use r_11=w/(az)-(x+y-a), r_12=w/(bx)-(a+c-x), and w^2=K. Expansion reduces exactly to
```
N_r(w)=xy+ac-w(1/z+1/b),
D_r(w)=-(y+c)+w(1/(az)+1/(bx)).
```
For column k=1 the cells are az and cx and the contrasts y-a and b-x. It gives
```
N_c(w)=xy+ab-w(1/z+1/c),
D_c(w)=-(y+b)+w(1/(az)+1/(cx)).
```
Cross multiplying shows det((N_r,D_r),(N_c,D_c))=0 identically for the SAME w. For the constant coefficient after reducing w^2=K, the two terms are (c-b)y(x-a) and (c-b)y(a-x); the linear coefficient splits into (c-b)(bc-yz)/(bcz) and its negative. By relabeling the other two rows or columns, the same identity holds for all four row-column bank comparisons.

This homogeneous identity also handles zeros of the pair: a row pair vanishes identically iff w=acz=bxy, because D_r=0 gives r_12=-r_11 and N_r=0 with nonzero r_11 gives r_11=(c-x)-(y-a). The other row obtained by swapping the two remaining rows AND columns (b<->c, y<->z) vanishes iff w=aby=cxz. They cannot both vanish, since comparing acz=cxz gives a=x. That contradicts the nonzero rectangle contrast. Symmetrically at least one column pair is nonzero. Therefore the same-w pairs define a unique projective constraint for each sign, regardless of possible individual zero pairs.

## Opposite roots are impossible

If actual rows use w and actual columns use -w, their common physical H implies the two projective constraints for +w and -w coincide. Hence in particular the two signs of EVERY row pair are proportional (zero vectors included).

For row l=1 write N_r=N0+wN1, D_r=D0+wD1. Comparing signs gives the condition N1D0-N0D1=0 since w!=0 and characteristic zero. But
```
N1D0-N0D1=(a-x)(y/(az)-c/(bx)).
```
As a!=x, this forces bxy=acz. The swapped row forces cxz=aby. Multiplying and cancelling the nonzero q factors gives x^2=a^2. Again a!=x, so x=-a.

Apply the same argument to every cross cell. Every even permutation and odd permutation share exactly one cell (their relative permutation is a transposition). Thus EVERY odd q is the negative of EVERY even q. The equal sums of even and odd q then force all six q to vanish in characteristic zero, contradicting K!=0. Therefore the opposite-root branch cannot satisfy the ordinary physical incidence.

This proof does not assert that the equal-root branch is impossible or that all the remaining hyperplane tangent/gradient conditions are sufficient; it establishes the necessary synchronization without assuming a two-support internal node.

## Finite independent replay
Before finding the algebraic proof I tested 100 random balanced height matrices over F_1009 (LCG seed21, update 1664525*s+1013904223 mod 2^32; take mod1009). Of these 49 gave split nonzero K, nonzero root coefficients and all six valid internal coordinates. On their 196 two-shore sign choices, 98 equal choices gave rank5 on all nine physical eight-node banks and 98 opposite choices gave rank6 on all nine. This is corroboration, not the proof. Example height rows (986,271,547), (931,173,700), (896,351,557), two coefficients 591 and 967 mod1009. The physical bank consists of P_lj and R_l for l!=i plus P_ik and C_k for k!=j in the 7-coordinate trace-zero-plus-vertical embedding.
