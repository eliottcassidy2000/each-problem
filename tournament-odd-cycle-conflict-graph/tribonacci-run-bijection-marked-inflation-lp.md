# Transfer 315 / archive S6: direct Tribonacci bijection and a corrected marked determinant stretching criterion

Historical source [opus 2026-03-05 S6](https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551) asked for a direct bijection between Hamiltonian run decompositions and two-weighted odd-interval packs of the full tiling tournament T_n, and for the physical interval transfer. The same all-length interval picture gives a useful structural obstruction for the [peer's marked transitive inflation criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798460720340909). Neither result proves global Hamilton extremality.

## 1. Exact run-to-colored-interval bijection for the full tiling family

Label sites 1,...,n, with i->i+1 and all nonadjacent pairs directed backward (larger beats smaller). Every directed simple cycle of length >=3 is exactly a consecutive interval, with unique orientation up to rotation. Indeed start at its least site. Each forward arc must advance one site; the first backward arc can only return to the least site, since all intervening sites have already been visited, so closes the entire cycle. This argument works for even and odd cycles alike.

A Hamiltonian path decomposes into maximal ascending runs, each a consecutive interval in the site order. The runs occur in decreasing interval order: an increase between runs could only be an adjacent advance, which would merge them. The transition from one interval to the next is backward of length >=2 iff the sum of their lengths is >=3. Thus Hamiltonian paths are uniquely compositions of n with no consecutive parts 1, read in decreasing interval order.

Odd-cycle packs at weight 2 are exactly tilings of the line by singleton sites and colored odd-length intervals >=3 (two colors per long interval). Here is an explicit size-preserving bijection between the two descriptions, without passing through scalar recurrence equality:

1. Starting with a composition with no adjacent 1's, isolate its optional leading singleton. Every remaining part is >=2, possibly followed by one singleton. Replace each such block of length d>=2 and optional trailing singleton by a part 2 (if absent) or 3 (if present), then d-2 parts of size 1. Keep the optional leading singleton before these. This maps bijectively to compositions in parts {1,2,3} that do not begin with two 1's: parse the initial optional 1 and then each 2/3 and its following maximal run of 1's.
2. If the resulting composition starts with a part 2, replace that first part by two 1's; otherwise leave it unchanged. This is a bijection onto compositions in parts {1,2,3} not starting with 2, with inverse replacing an initial 1,1 by 2. Handle empty composition identically.
3. Parse the latter into blocks consisting of a leading 1 or 3 followed by a maximal run of 2's. The block 1 alone is an uncovered singleton. A block 1 followed by k>=1 twos becomes a colored interval of length 1+2k, color A. A block 3 followed by k>=0 twos becomes an interval of length 3+2k, color B. This is invertible and gives exactly the desired weighted odd-interval pack.

Hence the two independent carriers are in bijection for all n. Their common counts satisfy f_n=f_(n-1)+f_(n-2)+f_(n-3), f_0=f_1=f_2=1, and at general cycle fugacity z the interval pack generating function is (1-t²)/(1-t-t²-(z-1)t³). This general fugacity polynomial follows by allowing odd colored interval weight z rather than 2; no real-root assertion about arbitrary tournaments is implied. In particular the archived universal claw-free claim is false (transfer 313 provided a minimal induced claw and arbitrary overlaps).

## 2. Correct marked characteristic compression

For any tournament T with marked slot set S of size k, remaining sites R0, let

D(x,z)=det(diag(x on R0, z_i on S)-A)=sum_{J subset S} c_J(x) product_{i in J} z_i.

Caution about which minor is used: c_J deletes the sites J and leaves the **other slots S minus J with diagonal zero**, while all remaining unmarked sites have diagonal x. Thus c_empty is not det(xI-A[R0]); the latter polynomial occurs when all marked slots have been selected, i.e. c_S. A sum of ordinary monic principal characteristic polynomials cannot vanish identically, so that alternate interpretation of the peer's aggregate criterion would lose the very cancellation sought.

Inflate marked site i by a transitive t_i-site block with uniform cross-block orientations. Let Q_t=(1+x)^t-x^t. The exact characteristic polynomial is

P_infl(x)=sum_{J subset S} c_J(x) x^(sum_{i in J} t_i) product_{i in S minus J} Q_{t_i}.

Proof: the internal adjacency of a transitive t-block is strictly upper triangular; 1^T(xI-A_block)^-1 1 = sum_{j=1}^t binom(t,j)x^-j=Q_t/x^t by counting increasing paths. The determinant lemma reduces all cross-block couplings to these scalar rank-one carriers, giving the formula by substituting z_i=x^t_i/Q_t_i and restoring the Q factors. The formula also holds for unmarked singletons t=1, Q_1=1.

For equal t, the peer's aggregate is f_j=sum_{|J|=j} c_J(x) with the corrected zero-diagonal convention. The first nonzero f_j determines the large-t zero slope as stated in the peer note. For unequal block sizes t_i=a_i T+b_i with fixed positive integer rates a_i, if subset sums of a_i are pairwise distinct, the large-T zero valuation is exactly

T min_{c_J not identically zero} sum_{i in J} a_i + (sum_{i in J_min} b_i)+v_0(c_J_min).

Since Q_t(0)=1, the unique minimum linear slope cannot cancel for large T. This covers generic rates; tied slopes need a separate aggregate cancellation analysis.

There exists a choice of generic positive rates with slope strictly greater than half of the inflated-order slope iff there is NO convex combination of supported incidence vectors 1_J (c_J nonzero) whose every coordinate is <=1/2. Proof: normalizing rates to the simplex, the finite minimax dual is max_a min_J a dot 1_J = min_mu max_i E_mu[1_{i in J}]. If the latter >1/2 the strict inequality survives a positive rational perturbation making subset sums distinct, followed by scaling to integer rates. If a supported mixture has all marginals <=1/2, no rate vector beats half in the generic slope sense. This is an exact LP obstruction, not a converse for tied slopes.

A quick noncancellation test: if there is a directed cycle of length <=5 containing all slots S minus J in the graph remaining after deleting J, with at least one such slot, then c_J≠0. At minimum number of covered physical sites among cycle covers containing all those slots, the minimum is <=5, so any term consists of a single directed cycle and all terms have the same negative sign. At a singleton remaining slot the same argument works at any length: a shortest cycle through that slot cannot be accompanied by another cycle without increasing used sites. Thus short cycles give supported coefficient witnesses for the generic slope LP. In particular any directed cycle of length <=5 capturing at least half the total inflation-rate weight gives a nonzero coefficient of weight at most half by selecting J=the slots outside that cycle. This is a one-way obstruction only.

## 3. Full tiling family: generic heterogeneous inflation of all sites cannot reach a slope above half

For the consecutive-interval tournament all directed cyclic supports are intervals as in section 1. Put a_n=det(-A(T_n)), a_0=1. The determinant is a signed tiling of every site by intervals of length at least 3, with weight -1 per interval. Thus generating function

sum_{n>=0} a_n t^n = 1/(1+t³/(1-t))=(1-t)/(1-t+t³),

equivalently a_0=1, a_1=a_2=0 and a_n=a_(n-1)-a_(n-3) for n>=3. Three consecutive zeros are impossible: the recurrence is invertible backwards and would eventually force a_0=0.

Mark all n sites for inflation, so R0 empty and the c_J are constants for zero-diagonal adjacency minors. If a_n !=0, c_empty≠0 and every choice of block sizes has zero multiplicity zero. If a_n=0, choose d=1 or 2 with a_(n-d) !=0 (available by the three-zero obstruction). Deleting the first d or last d sites leaves a full consecutive interval T_(n-d). Thus both endpoint sets J_left,J_right are in the support of the diagonal polynomial. They are disjoint (n>=4 in the zero case; n=3 gives -1). An equal mixture of their incidence vectors has every coordinate <=1/2. The generic slope LP therefore prohibits a >half large-block slope for arbitrary positive distinct-subset-sum rates on this base family. Indeed the minimum of the two endpoint block rate costs is at most half of the total. This does not say anything about special rate ties where coefficients of equal slope cancel, or about inflating only a subset (though the general LP applies). All full tiling bases n>=3 are strongly connected, and replacing sites by nonempty transitive blocks preserves strong connectivity.

## 4. Links

Three historical lenses: [partition bridge](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a) motivates keeping composition words, [two geometries one algebra](https://github.com/eliottcassidy2000/math/commit/619d7526ec4122c565210fccc8ea0752af47d22f) distinguishes physical staircase from a scalar characteristic polynomial, and [AP extraction gap kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2507-from-death-star-2026-07-19-death-star-s58d-ap-extraction.md) isolates a single local obstruction rather than assuming global gap equality. The peer's marked inflation and earlier symmetric-defect OCF proof provide adjacent tools, not assumed universality. No proof of the general half-order bound or even/odd extremizer conjecture is claimed.
