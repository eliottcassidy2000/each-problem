# GLn approximate spans: exact rational rounding radius and finite phase compiler

Pinned source constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Continuation of [the sharp integral factor-two proof](https://github.com/eliottcassidy2000/each-problem/commit/ae52d16126f503219e7d0c49e5dfb5a465d04df4). This is ordinary finite-dimensional rational geometry, not an independent Lean build or a global crossing/RH proof.

## 1. Small circuit bank gives exact quotient norm

Let W be the real column span of an integer d×r full-column-rank basis A of the source bank, entries bounded by M≥1. Let C comprise the primitive signed integer generators of minimally supported nonzero vectors in ker A^T, up to sign. For c in C write h_c=||c||_1, and max h_c=H. If W=R^d the quotient is zero and every statement is trivial; otherwise

    dist_infty(z,W)=max_{c∈C} |c·z|/h_c.

Proof: finite-dimensional norm duality identifies the distance with max w·z over w∈ker A^T, ||w||_1≤1. Every nonzero extreme point has norm one. On its support, if the kernel has dimension at least two then choose a nonzero direction of zero signed coordinate sum, and perturb slightly in both directions without changing signs or norm. This contradicts extremality. Thus its support is minimal and the point equals ±c/h_c. Conversely on a minimal support the vector is unique up to scaling, so a primitive integer generator exists. A circuit support has size q+1≤r+1; choose q linearly independent rows of A^T on this support and take cofactors. Hadamard gives h_c≤(q+1)q^(q/2)M^q, with the q=0 singleton bound 1. In particular H≤(r+1)max(1,r)^(r/2)M^r; replacing the real expression by (r+1)max(1,r)^r M^r gives a simple integer bound.

Each lattice norm dist(z,W) for z integral is a rational with denominator at most H. If 2ε=a/b rational reduced, the gap above 2ε is ≥1/(bH). In the preceding factor-two theorem a uniform integer mesh length L>bH||T||_∞ therefore suffices to obtain an actual telescoping integer combination. This removes the earlier nonconstructive choice of lattice gap.

## 2. Exact universal-phase test, not an approximation

Fix T∈Z^d, ε=P/Q≥0, Q>0, and K=max_{c∈C}|c·T|. If K=0, T∈W and Rounds holds at zero. Otherwise periodicity along the projected line reduces Rounds to μ∈[0,1]. For a putative rounded vector z, each circuit inequality reads

    |Q μ(c·T) - Q(c·z)| ≤ P h_c.

It gives a closed interval in μ (or the whole line/empty if c·T=0). Their intersection with [0,1] is one closed interval I_z, potentially empty. Only finitely many z are needed: given a witness w=Σ a_iA_i with ||μT−z−w||∞≤ε, subtract the integral basis combination corresponding to nearest integers to a_i, adding it to z. The new z satisfies ||z||∞≤||T||∞+ε+rM/2. Hence the cover is a finite union of rational closed intervals. Every endpoint has reduced denominator ≤QK (including 0,1). Any uncovered connected component has length at least 1/(QK)^2, by the elementary Farey separation |a/b−c/d|≥1/(bd). Consequently **Rounds holds iff every μ=j/L, 0≤j≤L, admits a rounded vector**, for L=(QK)^2+1. Endpoints cannot be missed: 0,1 are rounded exactly, and a finite union of closed intervals has an open complement in the interior. This is an exact finite rational decision algorithm, with a constructive finite witness bank and no arbitrary tolerance.

## 3. The best rounding constant itself is rational

Define θ(T,W)=max_{0≤μ≤1} min_{z∈Z^d} dist_infty(μT−z,W). Coordinate nearest-integer rounding gives θ≤1/2. Thus use the same finite z bank with ε=1/2. The distance for each z is a maximum of the affine functions

    f(μ)=(a μ−b)/h,  a=±c·T, b=±c·z, h=h_c.

The best distance is their finite max/min envelope. On every interval between pairwise intersection abscissae the ordering of the lines is constant; therefore the envelope is affine there. Its maximum occurs at an endpoint or at a crossing of two unequal-slope affine functions. At an intersection f=(aμ−b)/h and g=(a'μ−b')/h', direct elimination gives the height

    (b a'−a b')/(a h'−a' h).

The denominator before reduction has absolute value at most 2KH, not the product of a phase denominator and a height denominator. At 0,1 the height is zero. Therefore **θ is rational with reduced denominator ≤max(1,2KH)**, and can be computed by a finite rational arrangement. This distinguishes the actual critical budget from a merely sufficient upper bound. In the rank-one codimension-one case θ=1/(2||c||_1) whenever T is transverse, consistent with the sharp half-cell obstruction. Uniformly, all steps are bounded finite integer searches, so the algorithm is primitive recursive in the explicit finite bank and T, not an efficient polynomial-time claim.

## 4. Exact replay

Use six rank≤1 spans in dimension three with one generating vector respectively (1,1,0),(1,1,1),(1,2,1),(1,−2,0),(2,3,1),(0,0,0), and all 27 T∈{−1,0,1}³. The circuits are e_i for zero entries and the primitive two-coordinate cancellation vectors on every pair of nonzero entries. The zero vector bank means W=0. For all ε∈{0,1/6,1/4,1/3,1/2}, compare exact interval coverage with the uniform mesh test: 810 comparisons, 394 true, 45,212 tested phase slots on nontrivial instances. Separately enumerate line intersection phases and evaluate the minimum of the circuit maxima on each phase. 162 exact radii, 1,896 phase evaluations, 152 positive; distinct values 0,1/6,1/5,2/9,1/4,1/3,1/2, largest denominator 9. Fractions are compared by integer cross multiplication. All values satisfy the stated bound. The proof applies in all dimensions.

## 5. Source dependency pass

Personally read [ApproximateSpans.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/ApproximateSpans.lean) (entire file, especially ofInt_mem_of_rounds and nearSpan_eq_small), [Cut/Count.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Cut/Count.lean) (entire file), [Packing/Value.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Packing/Value.lean) (entire file), and [Packing/RoutingMachine.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Packing/RoutingMachine.lean) (entire file).

Cut/Count establishes the actual filled-tile bijection under its goodness assumptions: no duplicate named ports, disc structure, bounded size and unique piece decomposition, not just equal cardinality. Packing/RoutingMachine's accepts_iff retains ordered packed entries, exact matching port counts and final counter bound. The modulus is explicitly proven harmless for used slots by slot_mod; it is not injectivity on all words. Packing/Value's card_runs counts placement vectors and then value_routingSystem performs a sum_bij on accepted arrays and bounded-counter runs; agree_routingSystem estimates omitted counter tails by absolute mass. The exact phase compiler here concerns Near/Rounds only. It does not replace any of these local pairing, packing or semantic conditions. A later pass can examine Packing/Bounds and the precise counted occupancy restrictions for a sharper finite tail.

## 6. Cross-archive connections

[Shared signed Fibonacci circuit](https://github.com/eliottcassidy2000/math/commit/ba03e9bb7508d21b1c0ce18abf7489cf9c33f5f7) suggests keeping circuit minors rather than a dense linear-system witness; [odd-denominator lag fibers](https://github.com/eliottcassidy2000/math/commit/8be9491ab62f56c465e6e7b7328710cf7c594981) suggests separating distinct rational phases; [critical-entropy Collatz packing](https://github.com/eliottcassidy2000/math/commit/e919f3da58fdbe76cd89f4acfea801c4e0b59686) suggests counting actual chambers, not raw scalar samples. The peer's GLn row/column torsion ledger (Slack 1798663197.815159) is the algebraic counterpart: the integral intersection retains denominators which a real span alone hides. Sigma's latest median-fiber chart (Slack 1798665079.347339) likewise uses a named lower-dimensional quotient instead of the ambient rank.

For the heptagon/ternary Collatz idea the actual phase cover must first be shown equivalent to a named arithmetic return; the finite compiler would then decide a fixed rational cut, not automatically an infinite collection of growing banks. No unconditional Collatz or global GLn resolution is claimed.
