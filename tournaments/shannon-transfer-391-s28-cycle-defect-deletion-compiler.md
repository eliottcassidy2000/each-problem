# S28: sharp aggregate deletion compiler for cycle packing defect and count

Source [S28](https://github.com/eliottcassidy2000/math/commit/52d92f4ea018f20113df86b0c6da10499be7a8f2). Proved identities for every tournament order; sharpness in the linear/integral span, not an assertion of actual-board collision at every order.

Let p_(d,r) count families of r pairwise vertex-disjoint named directed odd cycles of length >=3, with deficit d = sum(length−1). Include p_(0,0)=1. Thus d is even and the support size is d+r. Put c_d=Σ_r 2^r p_(d,r). The [shifted Eulerian identity](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/tournament-forward-polynomial-full-integral-smith.md) states F_T(z)=Σ_d c_d(z−1)^d A_(n−d)(z). In the signed r-variable W_T(x)=Σ_perms ∏(x+A_uv−1/2), substitution z=(x+1/2)/(x−1/2) gives the entire identity
W_T(x)=Σ_d c_d W_transitive(n−d)(x).
For odd n this is the archived diagonal trace; for even n the actual diagonal trace cancels and W_T remains meaningful separately.

S28's coefficient at x^(n−5) follows immediately, for n≥5:
(n−4)! [ C(n,5)(5n−13)/12 − C(n−2,3)t_3 + 2t_5 + 4b ],
with b the number of unordered disjoint triangle pairs. Indeed only deficits 0,2,4 enter. The transitive signed sum at four selected edges only has runs of size 4 or 2+2 (an odd run cancels on reversal). On a transitive set of 5 or 3 the respective signed permutation sums with entries ±1/2 are 1 and −1/2 (120 and 6 direct terms, or the standard Eulerian polynomial). Counting placements and disjoint labels then gives (n−4)![C(n,5)+(5/2)C(n,6)], exactly the displayed constant. The deficit-two contribution is minus (n−4)! C(n−2,3)t_3 by the same two-edge computation. Deficit four gives c_4(n−4)! directly. The 2:1 weights of b and t5 occur in every Taylor level, not just the archived first two checks: both have the same deficit.

## Exact aggregate deck inversion

Let D_j(z)=Σ_(|X|=j) F_(T−X)(z). Convert D_j to its shifted Eulerian coefficients c_d^(j) on size n−j. Then
c_d^(j)=Σ_(r=1)^R binom(n−d−r,j) 2^r p_(d,r),
R=min(d/2,n−d), for d>0 with R≥1.
Indeed a packing survives precisely when the deletion avoids its d+r named vertices. This is the hidden support marker missing from the forward polynomial.

Levels j=0,...,R−1 recover the full vector (2^r p_(d,r)) by an integer unimodular inverse. The matrix is evaluation of the binomial polynomials binom(x,j) at R consecutive nonnegative integers x=n−d−R,...,n−d−1. Translating x by the first point is a unit triangular binomial change by Vandermonde convolution; the shifted evaluation binom(i,j) on i=0,...,R−1 is another unit triangular matrix. Thus all arithmetic remains integral, no division except the known powers of two used to recover p itself. This works in every characteristic for the weighted coefficient vector, not the unweighted p over characteristic two.

All d are recovered from levels 0 through floor(n/3)−1 when n≥3 (empty bank suffices for n<3): the maximum possible R is floor(n/3), attained at d=2 floor(n/3).

## Why that many aggregate levels are necessary for linear recovery

The unweighted packing-coordinate vectors p(T) of actual tournaments on n sites span the full integral lattice in coordinates (0,0) and every feasible (d,r). To see this, choose positive even d_i with sum d and r parts. Take the ordinal join of r transitive blocks on d_i+1 vertices, each with only the arc from its last vertex to its first vertex reversed. Pad with n−d−r transitive sites. Every odd cycle in a block uses the single return arc, so at most one cycle from each block can be in a packing; the unique top-deficit cycle in each block is its full increasing path closed by the return. Thus the sole coefficient at deficit d is p_(d,r)=1, while all others have smaller deficit. The transitive tournament gives the constant coordinate. Triangular elimination constructs every coordinate as an integer combination of these actual vectors. There is no appeal to arbitrary fictive packing coefficients.

For any choice of fewer than floor(n/3) aggregate deck levels, restrict the linear read to the deficit d=2 floor(n/3) subspace. It has floor(n/3) independent coordinates, but each size supplies only one scalar. Thus the read has a nontrivial rational kernel, and the integral lattice statement supplies a signed integer combination of actual boards realizing a kernel direction. This proves sharpness for linear/additive decoding over actual boards (or distinguishing arbitrary multisets after summing their readouts). It does NOT assert that every smaller bank has two single tournament witnesses, nor rule out nonlinear recovery on a restricted host.

## Small real collision, separated by one deletion level

Two six-site outmask boards, zero-based:
A=[58,4,1,6,14,30], B=[38,8,2,5,15,30].
Both have F=[17,105,238,238,105,17], as checked over all 720 permutations each. Their (t3,t5,b) are respectively (4,4,0), (4,2,1), by direct cyclic-support enumeration. Both have c_4=8, but c_4^(1)=8 versus 4 (the triangle pair occupies all six). Hence c5+2b really loses information even for actual tournaments. The ordinal join with a transitive tail preserves the full forward-polynomial collision and retains the deletion-level distinction at every larger size.

## Cross-links
- [Vitali atoms](https://github.com/eliottcassidy2000/math/commit/497fad88b999d9e491d91cb1c1ec4a9e8d5d838f): a formal atom decomposition is not automatically a physical single-board realization; the triangular actual-board basis is what justifies the linear lower bound.
- [Formal-group telescopes](https://github.com/eliottcassidy2000/math/commit/8e1cf562ee7dc022c6e058da3f32d7ce0aeb2d06): here translation on the integer binomial basis supplies an actual unimodular telescope.
- [Vertex-deletion Möbius sieve](https://github.com/eliottcassidy2000/math/commit/c43138e117687ed11f987ed0530472a71dc2b83b): the aggregate avoids retaining all named deletions, yet recovers precisely one additional support statistic at each rung.
- Peer [exact finite moment read of the padded spline](https://app.slack.com/archives/C0CR5PHT4LR/p1798466206685779) retrieves deficit but not cycle count. Adding deletion moments splits that alias. This is not a new Chan–Pak coverage theorem.
