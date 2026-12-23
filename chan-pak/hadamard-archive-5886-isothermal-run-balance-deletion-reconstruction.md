# The complete three-run isothermal Hamilton series is strictly balanced: exact deletion-deck reconstruction

Archive rotation 5886. Input [Neményi five/eleven stress deletion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nemenyi_five_eleven_deletion_20261208/README.md), which on one fixed isothermal net reduces line samples to a transitive tournament or C3[TT_a,TT_b,TT_c] according to whether the amplitude sign word has two changes. It gives H=11 at (2,2,1), marked deletion 5,5,1,5,5, and a formula for c=1. Here we solve the arbitrary three-run case with a symmetric generating function, strict balancing, and a reconstruction theorem for the whole merged three-run family. Neighboring [signed pentagon tight frame](../moore-degree-57/hadamard-archive-5885-signed-pentagon-tight-frame.md) and [two-apex physical circulation](hadamard-archive-5876-two-apex-circulation-reader.md) distinguish the actual marked incidence. This is a combinatorial theorem on the source's line-sampling family, not an assertion about arbitrary isothermal stress fields.

## Exact all-order path series

Write H(a,b,c)=H(C3[TT_a,TT_b,TT_c]) with the order A->B->C->A. If one block has zero size the remaining tournament is transitive, with H=1 (including empty). Let X=exp(x)-1,Y=exp(y)-1,Z=exp(z)-1. The complete EGF is

       F(x,y,z) = sum H(a,b,c) x^a y^b z^c/(a! b! c!)
                = ((1+X)(1+Y)(1+Z)+XYZ)/(1-XYZ).

Proof: every Hamilton path is segmented into maximal nonempty same-block runs. Between runs the only legal directions follow A,B,C,A,... cyclically. For each block the r runs are an ordered partition of its marked vertices into r nonempty parts, each internally traversed in forced increasing order; its count is r! S(n,r), with S a Stirling number of the second kind. Therefore each run contributes X,Y or Z in this multivariate EGF. The run word is empty or starts at one of three places and advances cyclically. Group lengths modulo three to sum 1+(X+Y+Z+XY+YZ+ZX+3XYZ)/(1-XYZ); this simplifies as claimed. In particular H is symmetric in a,b,c, even when a permutation of the blocks reverses orientation.

## Strict deletion and balancing inequality

For every a>b>=1 and c>=1,

            H(a-1,b,c) > H(a,b-1,c).                              (1)

This holds at all orders. The point is that deleting a vertex from a larger run changes the literal allocation of Hamilton runs in a strict direction; the total size on the two sides is equal.

Put U=XYZ and V=(1+X)(1+Y)(1+Z)=exp(x+y+z). Differentiation gives
     (partial_y-partial_x)F = Z(X-Y)(1+V)/(1-U)^2.
We prove the coefficient in x^(a-1)y^(b-1)z^c is strictly positive. Write (1-U)^-2=sum_(k>=0)(k+1)U^k. The positive weights in z reduce the x/y coefficients to differences
 f_(k+1)(n) f_k(m)-f_k(n) f_(k+1)(m)
and the corresponding g differences, where n=a-1>m=b-1, f_k(j)=j![x^j](exp(x)-1)^k=k!S(j,k), and g_k(j)=j![x^j]exp(x)(exp(x)-1)^k=k!S(j+1,k+1). All these differences are nonnegative from the following elementary total-positivity inequality (including zero cases):
        S(n,r+1)S(m,r) >= S(n,r)S(m,r+1) for n>=m.

For completeness, represent S(n,r) by weighted lattice paths from (-n,0) to (0,r) of horizontal-time steps either staying at height h with weight h or raising by one with weight 1. This records S(n+1,r)=r S(n,r)+S(n,r-1). Every pair on the right, from the earlier source to the lower target and the later source to the higher target, has intersecting vertices: the first path starts at height >=0 when the second begins, but their final heights are reversed. Swap their tails at the first intersection. This preserves the product of weights and injects those pairs into the left, with inverse using the same first intersection. Multiplying by the fixed factorials gives f and g inequalities. The k=0 term with V gives a strictly positive difference because g_0(j)=1, g_1(j)=2^j-1 and n>m; its z factor Z exp(z) has positive coefficient for c>=1. This proves (1).

As a consequence, moving one vertex from the larger run into the smaller strictly increases H whenever their sizes differ by at least two (all runs nonempty); apply (1) with the enlarged second run. Thus H is strictly Schur-concave over triples of positive integers of fixed total size. Equivalently every standard balancing transfer towards a sorted more balanced triple increases H strictly. The minimum at total n>=3 is the unordered triple (n-2,1,1), where H=2^(n-2)+1 by the source singleton-wing identity. The maximum is the most balanced triple, unique up to permutations. This is different from finding arbitrary Hamilton counts in all tournaments. Even within this particular family the intermediate sorted triples need not fill the integer gaps.

## Full deletion deck reconstructs the three-run sizes

Take the unordered multiset of n deletion-card Hamilton counts of a positive three-run tournament. All vertices in any one block give the same count by the block model. Equation (1) says the deletion card values strictly increase with the original block size (equal-sized blocks give equal values by symmetry). Therefore the k distinct numerical levels in the deck correspond exactly to the k distinct block sizes.

If k=3, their multiplicities themselves are the ordered sizes, and if k=1 the sizes are (n/3,n/3,n/3). If k=2, the multiplicities m1,m2 in increasing numerical order have just two possible interpretations: (m1/2,m1/2,m2) or (m1,m2/2,m2/2), as appropriate when these are positive integers in increasing size order. If only one is admissible we are done. If BOTH are admissible, write m1=2u,m2=2v; then v>2u. The small-level deletion count for the first interpretation is H(u-1,u,2v), and for the second H(2u-1,v,v). For u=1 the first is 1 and the second >1. For u>1 the second triple is strictly more balanced in the integer majorization order (higher minimum, lower maximum, same total); a finite sequence of unit balancing moves takes the first to the second, each increasing H by (1). Thus these two small-level counts differ strictly, resolving the ambiguity.

Consequently the deletion count deck determines the unordered triple (a,b,c) at every size. Any ordering of the three sizes differs by cycle rotation and possibly converse; hence the deck determines the actual merged isomorphism class within this line-sampling family. It does not recover the converse orientation for unequal sizes, and makes no claim for unrestricted tournaments. Also the transitive class's deck all ones coincides with the positive run (1,1,1) deck at n=3 only; n>=4 the positive run family has at least one strict >1 deletion. This is a marked physical reconstruction result rather than matching the five-site total 21 with a forbidden Chan–Pak value.

## Coverage limitation as an exact input to construction

If H(a,b,c)<=R, monotonicity under induced deletion (or the positive run series) and the c=1 formula give H>=2+(2^a-1)(2^b-1)>=2^(a+b-2)+2. Likewise for all pairs. Therefore a+b,b+c,c+a <= log2 R+2; the entire line-sampling family produces only O((log R)^3) distinct counts up to R. This shows why simply sampling more points on the same quadratic-sign line cannot settle absolute prime/7p coverage. The next productive approach is to vary actual sampling geometry or admit additional named stress sign transitions while maintaining a finite physical comparison model. It is not a no-go for other stress nets.

## Exact replay and related mechanisms

Build the ordered Stirling bank f[n+1,k]=k(f[n,k]+f[n,k-1]) (f[0,0]=1), and sum 3 f[a,k] f[b,k] f[c,k] plus the three single-high and three double-high products at indices k and k+1 for k>=1. This is exactly the generating series above on positive triples. Tested all 16,675 strict deletion comparisons with total n<=60, and distinctness of all 6,145 sorted positive triple decks in that range, as well as 120 literal subset-DP Hamilton counts for all positive ordered triples n<=10. Every test passed; proofs are all-order independent of these finite controls.

This connects [Hardy's cyclic-cap coefficient contrast](https://github.com/eliottcassidy2000/each-problem/commit/a81ab2899bf4e5cd8605c38874c87939a62ff032), [the marked two-apex circulation repair](hadamard-archive-5876-two-apex-circulation-reader.md), [eigenlattice chart reconstruction](../moore-degree-57/hadamard-archive-5883-opposite-shift-smith-gluing.md) and the older [five stress normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/five_stress_connection_atlas_20261112/STRESS.md). They are separate examples where named physical multiplicities matter. The strict dominance inequality now tells exactly how the 5-to-11 card experiment extends, rather than relying on its special five-site symmetry.
