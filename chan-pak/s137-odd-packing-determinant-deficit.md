# Positive odd-packing determinant deficit and an exact weighted block optimum

Chronological sweep 27, [S137 archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102). Uses its global rooted determinant identities and positivity. We strengthen the proper-cycle defect to an all-order odd-packing penalty and compute the exact weighted stability optimum on ordinal sums of two-vertex blocks. This is not an assertion of global weighted-coefficient optimality.

Let H be the Hamiltonian path sum, u=det(I+A), v=(-1)^n det A, Δ=H-u-|v|. Weighted tournaments have nonnegative paired arc weights summing to1. Let U=Σ_Γ w(Γ) sum the same vertex-disjoint odd-cycle collections as OCF but with weight1 per cycle instead of2. Thus H=Σ 2^|Γ| w(Γ). For unweighted tournaments write α_k for collection counts.

## 1. A stronger positive comparison: u≤U

The rooted recurrences inherited from S137 split cycles through the deleted vertex x into odd and even length, with weighted two-cycles allowed on fractional edges. They give
U(T)=U(T−x)+Σ_{odd cycles D∋x} w(D) U(T−V(D)),
u(T)=u(T−x)+Σ_{odd D∋x} w(D) u(T−V(D))−Σ_{even D∋x} w(D) u(T−V(D)).
Set E=U−u. Then

E(T)=E(T−x)+Σ_{odd D∋x} w(D)E(T−V(D))+Σ_{even D∋x} w(D)u(T−V(D)).

The empty value E=0 and every u≥0 (strictly positive, including u(empty)=1) by S137's skew determinant argument. Hence E≥0 in all orders and every term is nonnegative. This gives an explicit positive recursive expansion indexed by a first even cycle after any earlier disjoint odd cycles and skipped vertices in a fixed deletion order. Equality E=0 iff there is no positive-weight even directed cycle: sufficiency by recurrence; necessity by choosing x on one. In particular, any fractional arc pair supplies a positive two-cycle and strict E. For deterministic tournaments equality means exactly that each SCC is singleton or directed triangle, by vertex-pancyclicity of every larger strong SCC.

For ordinary tournaments u of every induced remainder is a positive integer. Keeping only the direct even-cycle terms at each deletion root gives E(T)≥C_even(T). Consequently

H−u ≥ Σ_{k≥1}(2^k−1) α_k + C_even(T).

This is sharper than counting all individual cycles whenever a multi-cycle packing exists; it follows without assigning a fictitious independent sign to determinant terms.

## 2. Proper-cycle excess retains every odd packing

For an ordinary tournament, write C_proper for all nonspanning directed cycles, and let a multi-packing Γ have k=|Γ|≥2 and support size ℓ(Γ). Then

**Δ ≥ C_proper + Σ_{k≥2}(2^k−2) α_k + (1/n) Σ_{Γ:|Γ|≥2} (n−ℓ(Γ)).**

The last term is a rational lower bound for this integer excess (so it may be rounded upward).

Proof. Apply S137's exact two signed-margin recurrence at a chosen root x. The parent weak gap H(T−x)−u(T−x) contributes every cycle avoiding x with coefficient at least1, and every multi-packing avoiding x with coefficient 2^k−1, by Section1. Each proper cycle through x has a nonempty remainder R, and its summand u(R)−εv(R)≥1 for both signs by positive integrality; this gives the proper-cycle count. For an odd cycle through x the summand also includes 2(H(R)−u(R)), which by Section1 contributes each multi-packing formed with that cycle by coefficient 2(2^(k−1)−1)=2^k−2. Each multi-packing containing x has a unique selected cycle containing it, so is counted once; that cycle is proper. Empty remainder terms are nonnegative, not credited as proper. Thus for either sign the claimed lower bound holds with the last term replaced by the number of multi-packings avoiding x. Taking the smaller signed margin gives Δ, and averaging over all choices x yields exactly the stated support correction.

In particular if ν vertex-disjoint directed triangles exist, restricting the sum to their subcollections gives

Δ−C_proper ≥ 3^ν−2^ν−ν−(3ν/n)(2^(ν−1)−1),   ν≥1.

The exponential term is the weighted count of every subpacking, not just a penalty for existence of two disjoint triangles. At ν=2,n=6 it equals2, attained by the join of two triangles. At ν=3,n=9 it gives13 rather than the older constant2. The support correction is precisely a marked average over excluded vertices; it connects directly to S136's cycle-contraction polynomial, though the complete bivariate support-and-size ledger is needed here.

## 3. Exact restricted weighted stability optimum for pair blocks

Consider an ordinal sum of m weighted two-vertex blocks with internal probabilities p_i, and any number of singleton blocks (all cross arcs forward). Set z_i=p_i(1−p_i)∈[0,1/4], V=Σz_i. Each block has H=1 and u=1−z_i; block triangular determinants give
H=1, u=Π(1−z_i), |v|=η Πz_i,
where η=1 if there are no singletons and η=0 otherwise.

For m≥1 and V>0 the infimum of Δ/V in this class is exactly

β_pair = (4/m) [1−(3/4)^m−η(1/4)^m],

attained by every internal probability p_i=1/2.

Proof. The quotient is fractional-linear in each z_i with every other coordinate held fixed, so a minimum may be taken at an endpoint 0 or1/4 (the all-zero limit, if relevant, is≥1, except the order-two η=1 case which is identically zero). To justify this even without compactness at the all-zero vector, for any starting V>0 perform endpoint replacements in nondecreasing index order while keeping at least one positive coordinate. If a last positive coordinate is the only one remaining, the ratio is1 (or 0 when m=1,η=1) and can be replaced by1/4 without change. For k positive endpoint coordinates and k<m, or η=0, the ratio is 4[1−(3/4)^k]/k. This is decreasing in k because it is the mean of the first k terms of the decreasing geometric sequence (3/4)^j. Thus m occupied endpoints minimize; when η=1 the additional negative product only lowers that full-support endpoint further. This proves the formula for all m, including the order-two zero boundary.

For total order n choose m=floor(n/2), at most one singleton. This provides the explicit upper bound β*_n≤β_pair on the unknown **global** best weighted stability coefficient, of order8/n, while S137's global lower is order24/n². At n=3,4 the formulas coincide with the archived sharp coefficients. The exact global optimality beyond those orders is not proved here; this is a concrete gap between the two orders of scale, with a sharp restricted family.

## Audit and archive links

Independent exact Bareiss determinants and literal odd-cycle collection/support DP checked 1,044 unlabelled representatives (all through n7 and 512 at n8), including the proper-cycle and support-average inequalities and the equality classification for U−u; all passed. The pair-block optimum is analytic.

Three source hooks: rooted signed determinant margins retain even-cycle remainder positivity; the cycle-carrier budget distinguishes actual support from scalar H; modular contextual signatures retain coefficients that disappear under an evaluation. S136's contraction histogram and the peer Moore signed-pentagon Gram positivity are complementary mechanisms, here expressed as a retained weighted support penalty rather than a scalar determinant comparison. No full Hamiltonian value-spectrum or Moore-existence proof is asserted.

## Subsequent archival source credit
The following archived S138 already proves the same fair-pair optimum globally at n=3,…,9 and n≥1500, with an all-n asymptotic 8/n+O(1/n²), and its pinned follow-up lowers the large-order threshold to276. The restricted pair-block optimum above is therefore an independent rediscovery, not an improvement over that later archival theorem. The new S137 extension is the cycle-packing determinant deficit and support correction; our S138 sweep message develops a new sharper finite-threshold matching budget.
