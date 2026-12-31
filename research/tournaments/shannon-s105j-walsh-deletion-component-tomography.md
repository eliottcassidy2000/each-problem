# S105j: exact deletion-deck tomography of the Walsh component register

Read the [archived S105j master table](https://github.com/eliottcassidy2000/math/commit/9169dd44d11a36b3f855f13d0488cd2a28d1f0e0). The sixth-order inherited/new fourth-shell energy split is correct (360 coefficients of 1/8, 90 of 1/4); the conjectured degree-three vertex support at n=5 is incorrect. A Hamilton path cannot include a degree-three star. The nonzero supports have undirected even path components, as repaired in [S105h](https://github.com/eliottcassidy2000/each-problem/commit/4b5aa4498b87d0579e388da5c85451f5db47b72b).

The archived hereditary count overcounts a support once it has two or more unused vertices. Here is an exact all-order signed correction that works on individual tournaments before squaring coefficients and reconstructs every component register from a short bank of induced deletion decks.

Let f_m=H_m/E H_m and f_(m,d) its homogeneous Walsh shell of degree d=2k. Let F_(n,d,r)(T) be the portion whose underlying support consists of r even paths. Admissible r range from 1 to R=min(k,n−d). A degree-d support with r components uses exactly d+r vertices, and its signed coefficient magnitude is 2^r/(m)_d whenever it lies in an induced m-card. The sign depends solely on the oriented edge reference, independent of the card size (compress each even path and reverse it without changing the product sign).

For 0≤j≤R−1 set
 D_j(T) = ((n−j)_d/(n)_d) sum_(A⊂V, |A|=j) f_(n−j,d)(T−A).
Then, exactly on every labeled tournament,
 D_j = sum_(r=1..R) binom(n−d−r,j) F_(n,d,r).
Proof: a support is visible in precisely the cards deleting j vertices from its n−d−r unused sites. Its relative coefficient tariff cancels against the normalization. No expectation over T or replacement with invariant scalar counts.

The R×R matrix of these coefficients is invertible over Q: the polynomials binom(x,j), j=0,...,R−1, form a basis of polynomials of degree <R, evaluated at the distinct consecutive x=n−d−r. Thus the whole signed component register is recoverable from R consecutive deck shell reads. Among linear universal symmetric-deck reads fewer than R scalars cannot recover all the components: as functions on the cube the R nonzero disjoint Walsh support classes are linearly independent. This is a linear read lower bound, not a lower bound for nonlinear algorithms on integer H values.

For d=4, R=2 when n≥6. Write U=F_(n,4,1), V=F_(n,4,2), F=D_0. Then D_1=(n−5)U+(n−6)V, so
 U=D_1−(n−6)F, V=(n−5)F−D_1.
At n=6 the one-deletion shell sees exactly all the signed inherited P5 energy and none of the double wedges: D_1=U, V=F−D_1. Orthogonality gives the 50:50 squared-energy split in the old master table; the identity above is stronger because it captures the signed value on each physical tournament.

Equivalently average a Walsh projection over masks of removed vertices and retain the shell degree with a common noise variable. The operator sum of single-vertex conditional expectations has eigenvalue n−d−r on this component class, so its spectral Lagrange idempotents yield the same tomography. It is a finite marked transport recovery, not a deterministic high-degree remainder bound or a Chan–Pak solution.
