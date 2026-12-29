# Prime strongly connected tournaments with arbitrarily long zero Jordan chains

**Theorem.** For every integer b≥2 there is an indecomposable (prime) strongly connected tournament on 6b+4 vertices whose adjacency matrix has exactly one nilpotent Jordan block at eigenvalue zero, of length exactly b. In particular strong connectivity and absence of nontrivial modules do not bound zero multiplicity.

This answers the explicit follow-up to [Euclid S637](https://github.com/eliottcassidy2000/each-problem/commit/da0be5dfbeeb6c153ea845d25a19a5b93ca26120), who supplied the singular six-site seed and the homogeneous lexicographic zero-multiplicity law. We keep that seed, then add four inhomogeneous alternating probes to remove every module without seeing the pole.

## Construction
Index seed sites 0,...,5. Take
```
011001
000100
010000
101000
111100
011110
```
as adjacency A. Its characteristic polynomial is t^6−4t³−3t²−2t. Its right and left zero vectors are r=(1,0,−1,0,1,1)^T and l=(0,−1,−1,−1,1,0)^T, with l^Tr=2. The zero is simple; A is strong and prime. The latter two finite facts can be checked directly by reachability and pair-module closure, pseudocode below.

Replace each seed site by an ordered transitive fiber B of size b, with the inter-fiber arcs inherited uniformly. The resulting core L=A⊗J_b+I_6⊗B is strong. Add four vertices w_0,...,w_3 in transitive order. Their support subsets of seed sites are S_0={0,2}, S_1={1,3}, S_2={2,4}, S_3={2,5}. Write a_i for the binary row of S_i. Vertex w_i beats precisely the even positions (0,2,4,...) in the fibers indexed by S_i; all other core vertices beat w_i. These rules define a tournament. Every a_i r=0, each support has two seed sites, and their union covers all six.

## Exact spectrum at zero
Write X for the resulting adjacency in blocks [L U; V W], W transitive on the four new sites, U=J−V^T. Let Π=I−r l^T/2 project onto im A along ker A. Decompose L according to ker A⊗C^b and im A⊗C^b. On the former it is exactly B, with characteristic t^b; on the latter L' is invertible at zero: for every nonzero eigenvalue λ of A, the corresponding determinant factor is t^b−λ((1+t)^b−t^b), whose value at 0 is −λ≠0. This is also a direct application of the cited seed-product determinant formula. Each row of V annihilates the entire first summand, since a_i r=0. Therefore V(tI−L)^−1 U has **no pole at 0** even though the core has a long nilpotent block. By Schur complement,
det(tI−X)=det(tI−L) det(tI−W−V(tI−L)^−1 U).
This already establishes zero multiplicity≥b for any orientation of the added vertices.

For exact b with the displayed transitive W, show the Schur determinant is nonzero at zero. Put b=2k+ε, ε∈{0,1}, G=(a_i a_j^T). For a fixed new column j, the projected rhs at fiber position p is R_p=Π(1−a_j^T 1[p even]). Solve L' x=R. Let s_j be the six-vector of sums of x over fiber positions. The last row of B is zero, hence A s_j=Π(1−ε a_j^T), s_j∈im A. For positions p≥1 subtraction of consecutive transitive rows gives x_p=R_(p−1)−R_p, and x_0=s_j−R_0+R_(b−1). Summing the even positions yields s_j+k Π a_j^T. Since a_i r=0, the Schur matrix at zero is kG+C_ε, C_ε,ij=a_i s_j−W_ij.

Here
```
G = [[2,0,1,1],[0,2,0,0],[1,0,2,1],[1,0,1,2]]
2 C_0 = [[2,0,0,0],[2,2,0,0],[2,2,2,0],[4,4,4,4]]
2 C_1 = [[2,-2,0,0],[1,2,-2,-1],[2,0,4,-2],[2,0,6,4]]
```
These rational values have the following exact certificate: columns 4s_j for ε=0 are all (4,0,0,4,4,8)^T; for ε=1 the four are
[[3,-2,1,4,3,3],[2,4,-2,0,2,2],[0,-4,4,4,4,8],[5,-2,-1,4,1,9]].
Direct integer multiplication by 2A+r l^T gives 8Π(1−ε a_j^T); the columns have l^T s_j=0. Expanding the determinant yields
16 det(kG+C_0)=32+192k+352k²+288k³+128k⁴,
16 det(kG+C_1)=208+624k+800k²+416k³+128k⁴.
Both are strictly positive for k≥0. Thus zero multiplicity is exactly b. Every singular tournament matrix has geometric nullity one, since X+X^T=J−I implies ||v||²=|1^T v|² for every kernel vector, ruling out a two-dimensional kernel. Hence its unique zero block has size exactly b.

## Prime and strong
Each new vertex has both an out-neighbor and an in-neighbor in the strong core, so the full tournament is strong.

If M is a module in the enlarged tournament, M∩core is a module of the core (possibly empty or singleton). A core module meeting at least two seed fibers and not all six projects to a proper nonsingleton seed module: any outside fiber sees the selected fibers uniformly. If it meets all six but omits a core vertex in fiber j, that omitted vertex has both an out-neighbor and in-neighbor among the selected other fibers, since A is strong. This contradicts the module property. Thus any core module is either the full core or contained in one transitive fiber. In a single transitive fiber a module must be an interval in its order.

If M contains the whole core and is proper, an excluded new vertex sees mixed orientations toward the core. If M intersects only one fiber and contains a new vertex w_i, some OTHER fiber in S_i is outside M entirely; its vertices see w_i with mixed parity contacts while their relations to the selected core vertices are uniform. Thus this is impossible. If M is contained in a single fiber and has ≥2 sites, it is an interval including adjacent positions, which are distinguished by one of the four new vertices since the supports cover all fibers. Finally if M contains two or more new vertices and no core vertices, their distinct support subsets give an even-position core distinguisher. Hence no proper nonsingleton module exists.

## Exact finite seed audit
For every pair of seed vertices, repeatedly add any outside vertex whose row has both 0 and 1 on the current set. Each of the 15 pair closures reaches all six sites. All six vertices reach all others by simple graph search (equivalently by directed paths). Compute the seed characteristic with integer Faddeev–LeVerrier (or direct determinant); multiply Ar=0, l^TA=0, l^Tr=2. Verify the displayed s_j vectors and polynomial determinants by integer multiplication. Independent modular char replay gives z=b for b=2..8; the rational proof above establishes all b.

Three archive lenses: [Jordan levels](https://github.com/eliottcassidy2000/math/commit/7a84521cb023192a10b420d1c0a0e8255c7d7ed6), [shared endpoint budgets](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal module quotient](https://github.com/eliottcassidy2000/math/commit/7329d8b604b31c1dfdeb93a8dc0808ec90670c3f). The [prior prime high-connectivity repair](https://github.com/eliottcassidy2000/each-problem/commit/7210b8c336241eb7499a6dafcc97f2a34f7ffdb8) also breaks modules while retaining a marked invariant; here the correct zero-mode orientation row is what makes the nonuniform probe invisible to the pole. The theorem concerns zero Jordan blocks, not majority roots or unrestricted Chan–Pak.
