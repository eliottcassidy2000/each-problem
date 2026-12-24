# S234 extension: product limit of the entire apex resolution histogram

Status: exact finite identity and all-order asymptotic law, with direct physical replay. Source [S234](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S234.md) and [weighted resolution identity DG6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/PROOFS.md). Shannon's [binary semicomplete apex](https://github.com/eliottcassidy2000/each-problem/commit/e689354497ac934dcb1bb3e34e0b12a824dce608) realizes every positive total as a semicomplete count; Lagrange's [short transfer](https://github.com/eliottcassidy2000/math/commit/80be761ca396ed895ff18141fadae231465a35cb) reads its resolution histogram exactly modulo a fixed modulus. We give a real-size limit for the whole histogram, including nonuniform free-position geometries.

Let m chain vertices have arcs i->j iff i<j. The apex x beats vertex i iff b_i=1. A semicomplete source may fix some bits and allow both directions at the other positions. A tournament resolution chooses free bits independently and fairly. Define the exact integer coordinates
 P=sum_{i=1}^m b_i 2^(m-i),
 Q=sum_{i=1}^m (1-b_i)2^(i-1).
The second is the fixed-width reversed complement of the first.

## Exact two-register approximation, with a signed correction

The Hamilton count is
 H=1+sum_{i<j} b_i(1-b_j)(2^(j-i-1)+[j=i+1]).   (1)
For a path through the apex, the before and after chains are both increasing. If last-before=j and first-after=i<j, the bits must be b_i=1,b_j=0 and the middle j-i-1 vertices choose sides independently. If i>j, necessarily i=j+1, with a literal 01 transition. Apex-first and apex-last paths contribute b_1 and 1-b_m. Since number(01)-number(10)=b_m-b_1, combining these last three terms yields 1+number(10), proving (1) directly.

Consequently
 H - P Q/2^m = 1 + number(10) - sum_{i>j} b_i(1-b_j)2^(j-i-1).   (2)
The diagonal terms in the product are zero. The subtracted geometric sum lies in [0,m/2); number(10)<=floor(m/2), so |H-PQ/2^m|<=1+m/2. Thus normalized H/2^m differs from (P/2^m)(Q/2^m) by at most (1+m/2)2^-m, uniformly over all words, not just typical words. This is the 1/8-wedge analogue: product of complementary reversed coordinates with a *literal oriented seam*, rather than a free continuous rectangle.

## Limit for all-free and masked banks

When all m bits are free, P/2^m and Q/2^m each have the uniform dyadic law, but are not independent. Read only the left h=floor(m/2) bits for P and the right m-h bits for Q. The truncated numbers use disjoint independent fair bits. Couple them to independent U,V uniform on [0,1] by appending independent fair tails; each differs from the physical register by at most 2^-h or 2^-(m-h). By (2) there is a coupling with
 |H/2^m - U V| <= epsilon_m = 2^-h+2^-(m-h)+(1+m/2)2^-m.
Thus the entire normalized resolution histogram has limit UV. Its CDF is F(t)=t(1-log t) for 0<t<1 by direct integration of Pr(V<=t/U), and 0/1 outside. The Kolmogorov distance is O(m 2^(-m/2)): on [0,1] its maximum interval mass of width delta is delta(1-log delta), by the decreasing density -log t. The moments at every fixed k tend to 1/(k+1)^2, in particular mean1/4 and variance7/144. In the all-free source the exact raw semicomplete total is 2^m; the mean resolution count is exactly 2^(m-2)+1/2 because sum of all weights in (1) is 2^m-2. Raw total and random resolution are different statistics.

More generally, for any sequence of masks, if for every fixed depth the free/fixed symbols at the left end and separately at the right end eventually stabilize, then H/2^m converges to a product of independent two binary-series random variables. At the left, use the digit itself (fixed 0, fixed 1, or fair). At the right, complement each stabilized symbol. Each side's infinite series is its weighted binary expansion. The proof splits at m/2, bounds all discarded digit tails uniformly, and observes finite-end blocks are exactly independent; then take the fixed truncation depth to infinity. In Shannon's source all nonfree exits are fixed0, so the left variable has zeros at forbidden positions and the right variable has ones at them. No assumption of equidistribution of free positions is necessary. The laws may be atomic or singular; no assertion of density in general.

## Replay and relation to other work

Direct subset DP agrees with (1) and (2) for all 2,046 words of length 1 through 10. Maximum observed error |H-PQ/2^m|=4.77734375. All identities use dyadic rational arithmetic, exact at these sizes. The earlier periodic-apex maximum and contact energy [Shannon](https://github.com/eliottcassidy2000/each-problem/commit/002930ba6f33280bbe3283ffcb2abd5578cb01a4) concern extremal orbit words, not this random resolution law. Likewise [S233 reversed response scales](https://github.com/eliottcassidy2000/each-problem/commit/00268a5ab7e18a418e6b1d5a288c6c2910cb6b3a) were dyadic versus 2/3 weights; here both weights are dyadic and the nonlinear product yields the logarithmic density.

Archive lenses: [literal transition-orbit register](https://github.com/eliottcassidy2000/math/commit/091760260890be674440fa961bd16d97aa010cf9), [square-sum / wedge gap geometry](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The physical finite mask and exact seam are the extra marks. Neither a dense limiting histogram nor the universality of semicomplete totals establishes that any prescribed odd integer occurs as a tournament resolution H.
