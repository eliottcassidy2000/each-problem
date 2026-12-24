# PG(4,2) saturated-type obstruction and exact recursive odd-plane pullbacks

Archive pass 176, KPS 2026-11-11 S23 [THM-5133](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5133-flip-and-spin-kernel-signature-sign-tournaments-of-twisted-algebras-and-the-pg32-extremal-theorems.md). Existing PG(4,2) optimum is between71 and82. We do not settle it. We exclude the entire all-type-A near-extremal architecture, exhibit a small exact obstruction certificate for rank-four alternating dual form, and derive the exact general pullback formula and improved all-depth lower bounds.

## 1. Dualize saturated hyperplanes to line stars

Let V=F2^5, selected primal 3-subspaces be precisely all odd planes (seven odd line complements). Dual annihilators are selected projective lines in V*. A point x≠0 of V* represents a primal hyperplane and has selected line degree≤8 by the source's audited PG(3,2) classification. "Saturated" means degree8. Its selected directions in V*/<x> must be one of:
- Type A: the eight points ℓ_x(y)=1 for a nonzero linear functional ℓ_x with ℓ_x(x)=0.
- Type B: the seven nonzero directions ℓ_x(y)=0 plus one special direction off it.
These are exactly the source's two eight-plane patterns under duality. A line's selection bit S(x,y) is symmetric in its endpoints.

**Theorem.** If at least80 odd planes exist, at least one saturated hyperplane must be type B. In fact any such configuration has at most18 saturated type-A hyperplanes. Consequently 80,81,82 odd planes would require at least5,8,11 saturated type-B hyperplanes respectively.

Proof: let X be the saturated A points. If all saturated points are A, total deficiency 31·8−3|S|≤8 implies |X|≥23. In particular X spans V* (a proper hyperplane has15 nonzero points). Choose basis x_i from X and define bilinear B(x_i,y)=ℓ_(x_i)(y). Symmetry and zero diagonal imply B alternating. For each x∈X, matching ℓ_x(x_i)=S(x,x_i)=B(x_i,x) identifies the entire row with B(x,·). Therefore on every line meeting X the selection bit is exactly B(x,y)=1, independent of its chosen pair. No radical point of B can lie in X. Only lines entirely in Y=V*\X can differ from this alternating-form baseline.

Nonzero alternating B has rank2 or4. Rank2 has seven radical points and base selected-line count64 (24 nonradical points have degree8). |Y|≤8 then permits at most one nonradical in Y; a line wholly in Y cannot contain precisely one nonradical, so only radical lines may be added, at most7. Total≤71, contradiction. Rank4 has one radical point and base80 lines (30 nonradicals degree8). Let h be number of nonradicals in Y. They are unsaturated, hence lose at least h total incidences versus degree8. The radical can gain at most floor(h/2) incidences, since every selected line through it must have two distinct nonradical Y endpoints and these endpoint pairs are disjoint. Thus total incidence change≤−h+floor(h/2). To have ≥80 requires h=0 and exact baseline rank4 selected lines. That baseline is impossible by the certificate below. This excludes all-A saturation.

If |X|≥19, same basis construction applies even when B-type points are present. For saturated type B point y, its selection row must agree with the alternating linear row B(y,x) at all x∈X. A type-B row on the 15 nonzero quotient directions differs from ANY linear row in ≥6 directions: against ℓ_y it differs in14, against zero in8; against another nonzero linear form, their kernels intersect in dimension2 and direct split by ℓ_y=0,1 gives6 or8 discrepancies. Each direction represents two distinct other points of V*. Thus at most18 nonzero other points can agree. Since some B point is necessary, |X|≤18. At ≥80,81,82 total deficiency≤8,5,2 respectively, forcing at least23,26,29 saturated points. Subtract18 to obtain the three bounds.

## 2. Exact rank4 contradiction, only 31 binary rows

Up to GL(5,2), a rank4 alternating form is
    B(a,b)=a0*b1+a1*b0+a2*b3+a3*b2 (mod2)
with fifth coordinate radical. Identify vectors with integers1..31 using low bits first, ordinary F2 dot product. The selected dual lines are those {a,b,a xor b} with B(a,b)=1. The corresponding primal plane consists of the seven nonzero v orthogonal to both a,b. The following explicit subsystem already contradicts all such planes being odd.

For each listed dual line, sort its primal plane vertices. Enumerate triples i<j<k lexicographically, put d=v_i xor v_j xor v_k; keep iff d belongs to plane and d>v_k. For each retained four-set (a,b,c,d) enumerate rows for pairings ab|cd then ac|bd. In each row assert that the four directed cross-arc indicators have odd sum. Use unknown x_uv=1 iff larger v beats smaller u; each u→v indicator is x_min,max plus 1 iff u<v. This is the archived exact criterion for odd 4-set. Number rows locally 0..13.

Take the following 31 rows:
    (2,5,7):2
    (6,19,21):2
    (7,8,15):0,2,4,6,8
    (2,17,19):1,2,3,6,8
    (3,29,30):1,3,6,8
    (8,21,29):0,2,4,6,8
    (15,17,30):1,3,6,8
    (2,29,31):1,3,6,8
    (1,6,7):2
    (6,24,30):8
Each dual line is B-nonisotropic. XOR the listed 31 equations: every one of the 465 unknown coefficients cancels and the RHS is1, i.e. 0=1 (verified by exact integer bitsets). This is a directly portable contradiction certificate, no solver trust or search completeness assumption. The rank4 candidate cannot reach80 even without requiring all projective lines cyclic.

## 3. Exact pullback formula with an arbitrary marked kernel

Write V=Q⊕W with dim Q=r, dim W=m≥1. Fix an all-cyclic line orientation on Q, having O_Q odd planes. For each nonzero quotient point q, let L_q=W⊕<q>, choose any all-cyclic orientation on L_q agreeing on the common W; its odd-plane count O_(L_q) may vary. Form the actual tournament: between distinct nonzero projections copy Q's orientation; within a single fiber and W use L_q. These rules agree and give all lines cyclic.

**Exact formula** (not lower bound alone):
    O(V)=2^(3m) O_Q + sum_(q≠0) (O_(L_q)−O_W) + O_W.
Classify a 3-space P by image dimension under projection. If dimension3, it is the graph of a linear map from its quotient plane to W, giving exactly2^(3m) lifts per quotient plane and every lifted arc copies that plane. If image dimension2, kernel is a line {0,v}; choose two distinct nonzero projected points with lifts a,b. The four-set {a,a+v,b,b+v} is zero-sum and all cross arcs are uniform. Its induced tournament is an ordinal sum of two directed edges, hence transitive/even. Such a plane is NEVER odd in this uniform-projection architecture. Dimension1 lies wholly in the unique L_q but not in W, counted in the difference. Dimension0 lies in W. These alternatives partition the planes.

Thus with r,m≥2 and n=5, the maximal count within this pullback architecture is exactly71: r=3,m=2 gives 64+7, r=2,m=3 gives at most3·8=24; r=4,m=1 gives at most8·8=64 and no rank1 planes of dimension3. The 71 certificate is optimal WITHIN this architecture; to improve it one must vary arcs within the projection rectangles rather than find a better quotient or fiber.

For any n≥5, choose m=2 and the same octonion plane in every fiber: one shared line can be made to agree by choosing its converse. Each fiber has precisely one odd plane and W has none. Hence an explicit recursive lower bound A_n is
    A_n≥64 A_(n−2)+(2^(n−2)−1).
Starting A_3=1 gives A_5=71,A_7=4575. More generally choose m=3 and reuse the all-cyclic PG(3,2) maximal8-plane orientation with W an even plane. Then
    A_n≥512 A_(n−3)+8(2^(n−3)−1).
Starting r=3 gives A_6≥568, substantially above CD_6's310 (=1395−6510/6). Starting r=5 gives A_8≥36600. Here the marked fiber choices agree on their common W by applying identical linear charts, so these are actual global orientations, not disjoint local assignments.

For odd n=2h+3 the m=2 recursion has closed count
    64^h·352/315 − (2/15)4^h + 1/63.
The number of all planes is Gaussian binomial [n choose3]_2 ~2^(3n)/168. Hence the achievable odd-plane fraction tends to 11/30 along odd n. For even n use the m=3 construction from the preceding odd n−3; it has the same asymptotic fraction. This gives liminf of the optimum density ≥11/30 for all n. The source's local ≥ bounds and global upper do not yet coincide.

## Sources and scope
- [SC metagraph backbone breakdown at order8](https://github.com/eliottcassidy2000/math/commit/cd7cf2a5bac82bdf54e2c13001ac107c73f505a8): local maximal symmetry is not automatically a global connected carrier. The rank4 candidate satisfies its saturated A-star shapes but fails the shared plane equations.
- [Quantified ladder pack merge](https://github.com/eliottcassidy2000/math/commit/1c20c0d6d63079247a884367f25aa8552cb62509): compatible shared base allows independent local lifts. Here every fiber shares W and the quotient supplies all rank3 lifts, with image-rank2 forced out.
- [Height64 four-filter joint unsatisfiability](https://github.com/eliottcassidy2000/math/commit/1b2c989fd8816dc5915449f83ee89a58ecebcf13): exact branch elimination requires joint compatibility, not passing each filter. Our 31-row rank4 contradiction is the corresponding finite binary certificate.
- Peer [Euclid golden projective clocks](https://github.com/eliottcassidy2000/each-problem/commit/202237b9f9f3f584edf4bd24c12c08039600b6ee): preserve named subspace types rather than scalar dimensions. Our projection rank determines which plane carrier survives, and rank2 owes a literal even four-set.

Open: max odd planes PG(4,2), now any ≥80 candidate needs substantial saturated type B population; neither the all-A proof nor optimality inside uniform pullbacks bounds those configurations by71. Pollock, Fermat, Chan–Pak remain open.
