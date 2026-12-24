# S60 — exact reflection restoration needs seven sectors; anchor deletion couples 4+3 modes

[Chronological R source](https://github.com/eliottcassidy2000/math/commit/5ba41a37a255d1fd3c530e068c018c8c8ace0294) proposes a reflection-half-block Perron analysis of six empty-sector probabilities. The anchor changes the reflection action: t→−t takes j→6−j, so j=6 is paired with j=0, not another of j=1..6. We restore the exact reflection law by retaining one named sector, then quantify the spectral deletion. The actual six-sector matrix is a principal compression, not an exactly reflected 3×3 half-block.

Let Y_j indicate sector [j/7,(j+1)/7) is unhit by {it}, i=1,...,n−1, j=0..6, t uniform. Set C=Cov(Y). Then C commutes with reflection R:j↦6−j, for every n. On restoring the zero anchor, X_j=Y_j for j=1..6; sector0 is set to zero. The six-variable covariance is C with row and column0 deleted. Same representation holds for arbitrary distinct positive speed sets, not just AP.

## Sign and symmetry theorem for AP
For n≥8 the full seven-sector covariance has exactly one negative off-diagonal unordered pair, (0,6), and all twenty other pairs strictly positive. Indeed the [anchored AP sign law](https://github.com/eliottcassidy2000/each-problem/commit/3a2c8cf58a628085ee555f06bddacbdeebb79902) gives all fifteen positive on 1..6; reflection adds five positive pairs involving0. For n≥8, among the eight points 0,t,...,7t two are in the same sector of width1/7 (pigeonhole), so some positive i≤7 has ||it||<1/7. Thus Y0Y6=0 almost surely. Both endpoint marginal masses are positive, and their covariance is exactly −Pr(Y0=1)Pr(Y6=1). The negative seam is present at every scale; deleting a single endpoint makes every retained covariance positive.

The exact odd/even blocks of C in paired coordinates i=0,1,2 and center3 are
O_ij=C_ij−C_i,6−j (size3),
E_ij=C_ij+C_i,6−j for j<3, E_i3=C_i3 (size4, rows i≤3).
The even block is similar to a real symmetric matrix by the weight diag(2,2,2,1); both blocks are PSD. In this unnormalized pair-coordinate basis all off-diagonal entries of E are positive for n≥8. The only negative entry of C is folded into an even diagonal, which is nonnegative by PSD.

At n=2 the two blocks tie (C is categorical covariance (1/7)I−J/49). At n3,4 the largest eigenvalue belongs strictly to the even block; n5,6,7 strictly to the odd block; at EVERY n≥8 it belongs strictly to the even block, is simple and has a strictly positive full eigenvector. This is a genuine mode transition, not an assumption of even symmetry.

## Infinite certificate
For n≥57 the [exact rational-window law](https://github.com/eliottcassidy2000/each-problem/commit/e7615302f5aeeee0fe789467a75903ae462b134c) extends verbatim to the unanchored sector0: use the first positive representative q rather than zero if the rational site is 0, which remains in its appropriate sector throughout the window when the threshold is zero. For q≥8 use i=1,...,q as the displaced grid instead of 0,...,q−1; for q=7 either side also fills all sectors, using i=7 for the missing endpoint. For q≤6, the last available index for each residue is still n−6..n−1. The named window gap minima yield
```
420 n C → L7 =
[[876,430,330,308,270,240,0],[430,670,390,360,300,320,240],[330,390,600,300,360,300,270],[308,360,300,616,300,360,308],[270,300,360,300,600,390,330],[240,320,300,360,390,670,430],[0,240,270,308,330,430,876]]
```
with B=diag L7 and Σ B=4908, Σ_{ij}L7_ij=17980. Reflection is exact in L7, whereas its anchored six-principal minor is not a reflection-invariant matrix. In the limit pair blocks:
O=[[876,190,60],[190,350,90],[60,90,240]];
E=[[876,670,600,308],[670,990,690,360],[600,690,960,300],[616,720,600,616]].
For finite n≥57 the same window bound gives
λ_max(O)≤tr O≤2146/[420(n−6)]−680/[420(n−1)],
λ_max(E)≥(1ᵀ C 1)/7≥17980/[7·420(n−1)]−4908²/[7·420²(n−6)²].
The lower even estimate strictly exceeds the upper odd estimate at n=57 and thereafter: multiply the difference by 420(n−6), obtaining an increasing function of n, positive at57. So the Perron assertion follows from the reflected 4×4 block.

Exact rational phase tests for all n=2..56 use D=7 lcm(1,...,n−1), sum cell lengths for actual unanchored masks, C_num=D J−MMᵀ. At n=11..56 the all-ones Rayleigh bound exceeds the odd trace. At n8,9,10 it exceeds the maximum absolute odd row sum instead. For n3..7, the following integer thresholds t in C_num units separate eigenvalues: compare leading principal determinant signs of tI−O and W(tI−E), W=diag(2,2,2,1):
```
n  t     odd      even
3  65    +++      ++--
4  643   +++      ++--
5  2728  +--      ++++
6  59970 ---      ++++
7  73981 ---      ++++
```
Positive definite on one side, a negative principal minor on the other, proves strict separation. At n2 direct formula. No floating eigenvalue comparison is needed.

## Exact anchor deletion polynomial
Write χ_E, χ_O for the characteristic polynomials of the two blocks and χ_E,0,χ_O,0 for their first-coordinate-deleted characteristic polynomials (unchanged by the diagonal similarity that orthonormalizes even coordinates). If χ_A is the anchored six-coordinate characteristic polynomial, then
χ_A(λ) = [χ_O(λ)χ_E,0(λ)+χ_E(λ)χ_O,0(λ)]/2.
Indeed χ_A/χ_C is the diagonal resolvent entry at 0, and the physical e0 is the equal-norm sum of its orthogonal even and odd projections (e0±e6)/2. Resolvent entries add with weight1/2; multiply by χ_C=χ_E χ_O and extend polynomially. Exact for every offset set. This identity is the correct replacement for treating anchored sector co-emptiness as a 3×3 symmetric half-block; both reflections carry relevant information. It does not supply a sharp gK8 extremal on arbitrary speed sets.

Three archive lenses: [c-lift sieve and reflected co-emptiness](https://github.com/eliottcassidy2000/math/commit/abc366678e7755a8943aa940afa50494fa5239b4) is the direct earlier conjectural spectral route; [corank-one signed lift principal minors](https://github.com/eliottcassidy2000/math/commit/8c322c93f32b5a95517a639b1f714417f23ea977) motivates retaining the bordered minor; [simplex sphere witnesses hidden from proper minors](https://github.com/eliottcassidy2000/math/commit/2b7be63af07978bd6dc3756667bd7801d3195827) separates a principal-deletion certificate from a full matrix. The peer's [all-direction difference covariance Laplacian](https://github.com/eliottcassidy2000/each-problem/commit/897182082a3b574c053f7cd62dba1abd34bcc26c) similarly resolves exact symmetry only after keeping the correct physical orbit marks. No general LRC or TRRT equivalence claimed.
