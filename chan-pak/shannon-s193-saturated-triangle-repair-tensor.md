# S193 continuation: the saturated ternary seam becomes a named Hamilton tensor

**Proved for every k; exact finite controls.** 2026-12-24. Source: [S193](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S193.md), especially [triangle rearming](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/triangle_rearming/PROOF.md). The source gives the sharp birth budget ceil(m/2) for destroying triangle-module content in an ordered join of m old triangles. Here is the exact residue test at the saturated even budget, with a new sharp type tariff and tensor-rank barrier. It addresses the necessary arithmetic repair gate, not the Chan–Pak target spectrum itself.

## Construction and theorem

Let the old tournament be the ordered join C_1 -> ... -> C_(2k) of directed triangles. Add k named vertices x_1,...,x_k, with arbitrary incidences and arbitrary arcs among the new vertices. Set d_(x,i)=the number of vertices of C_i beaten by x, regarded in F_3. Compress the old triangles into k+1 blocks

    B_0=(C_1), B_j=(C_(2j),C_(2j+1)) for 1<=j<k, B_k=(C_(2k)).

The Hamilton count H of the full tournament is, modulo 3,

    H = (-1)^k sum_(pi,sigma) product_(j=1)^k
          d_(x_sigma(j),2*pi(j-1)+1) d_(x_sigma(j),2*pi(j)) .    (1)

Here pi runs over permutations of 1,...,k-1 with pi(0)=0 and pi(k)=k, and sigma runs over all permutations of the k new names. The formula ignores all arcs among new vertices and all within-triangle choices at a fixed contact degree. In particular it is a precise saturated resource test, not merely a necessary modular filter on the old quotient.

### Proof

Partition Hamilton words by their skeleton of module labels and individually named new vertices. If a triangle does not have any adjacency to a new vertex in the word, rotating that triangle acts freely on the skeleton's valid words, preserving all used arcs. Its contribution is divisible by 3. At the remaining skeletons all 2k triangles are exposed. There are at most 2k old/new adjacencies, so equality forces every new vertex to have both neighbors old, and each triangle to occur at exactly one such contact. Thus the 2k predecessor/successor contacts bijectively name all old triangles.

Fix the order of new names and the 2k contact labels. Deleting the new vertices leaves k+1 runs of old vertices. Within each run, module indices are nondecreasing. The first run ranges from 1 to its required final module index; the last ranges from its required initial index to 2k. An intermediate run ranges from its initial (successor-of-new) index to its final (predecessor-of-new) index. Distinct contact labels force a strict increasing pair in every intermediate run; otherwise this term is zero. The required endpoints ensure all runs are nonempty.

For triangle i, let r_i count these closed intervals containing i. Its contact run must contain at least one of its three vertices. Distribute the other two occurrences among allowed runs, then assign named triangle vertices to the occurrences. For a specified contact vertex: one occupied run permits one legal directed triple; two occupied runs permit one legal assignment for either multiplicity pattern (2+1 or 1+2); three occupied runs permit two assignments. The total independent local weight is

    1 + 2(r_i-1) + 2 binom(r_i-1,2) = r_i^2-r_i+1.

Multiply by d_(x,i) at a successor contact, or 3-d_(x,i) at a predecessor contact. There are no other compatibility conditions because distinct old modules have all forward arcs. This counts the skeleton assignments with those fixed contact labels exactly. Reduction modulo 3 kills the local weight iff r_i=2 mod 3; otherwise the weight is 1.

Sweep the ordered 2k module indices. The run coverage starts at height 1, ends at 1, gains one at each successor contact (left endpoint), loses one at each predecessor contact (right endpoint). At a contact index the closed interval count is the larger of the heights on either side. A surviving term cannot cross from height 1 to 2 since at that endpoint r_i=2; heights are nonnegative. Hence every surviving coverage walk alternates 1->0->1, with predecessor contacts exactly the odd module indices and successors the even ones. The first run must end at 1, the last start at 2k, and each intermediate interval is exactly [2j,2j+1]. All its triangles necessarily remain intact in that one run. The surviving block order is precisely pi above. Each predecessor degree becomes -d modulo 3; the k signs give (1). QED.

The same residue determines whether 3 divides the complete profile content g(U)=gcd_j j!pc_U(j). Indeed P_U(t), the count of covers in t labelled bins with empties allowed, is an integer polynomial: by the standard odd-cycle packing identity it equals the sum over disjoint odd-cycle collections Gamma of 2^|Gamma| t^(|U|-|V(Gamma)|+|Gamma|). This follows by assigning each cycle and each uncovered vertex its own choice of bin. Every power has parity |U|, and every exponent is positive for U nonempty. Thus P(0)=0 and P(-1)=(-1)^|U|H. Reducing integer arguments mod3, 3 divides all evaluations iff it divides H. The finite-difference identity of S193 identifies their gcd with g. This is only the 3-part of content, not a claim that other primes are excluded.

## Exact type cost; higher rank cost

For a new vertex x form its contact row d_x in F3^(2k), and matrix A_x with entries d_(x,2i+1)d_(x,2j) for 0<=i<k and 1<=j<=k. Formula (1) is a symmetric multilinear functional of the k matrices A_x (up to its common sign), summing all distinct named Hamilton traversals of the blocks. It vanishes if any three of the A_x coincide: the six label permutations have equal weight and distinct terms. This also shows vanishing when three nonzero projective contact rows coincide, since in F3 rescaling by -1 preserves A_x.

**Sharp tariff.** A nonzero residue requires at least ceil(k/2) nonzero projective contact-row types. This number suffices at every k. Partition the k consecutive seams (C_(2i-1),C_(2i)) into consecutive pairs of seams and possibly one singleton. Give each new vertex degree one exactly on the two or four modules of its own seam group, zero elsewhere. Give each group as many new names as seams; the actual orientations to the other modules can be arbitrary realizing these degrees. In (1), a group's names can only connect the block ends and starts of that group. A singleton forces its seam; a consecutive double group forces its internal block to be traversed between its two boundary blocks. Inducting from B_0, the only run order is the natural one; exactly 2! permutations of names per double group remain. The value is (-1)^k 2^floor(k/2), never zero mod3. This achieves the stated type minimum, for arbitrary internal new/new arcs. It is not a sharp count of isomorphism classes or H values.

**Tensor-rank necessary condition.** Let D=dim span{A_x}. Expand each matrix in a fixed basis. If k>2D, every multilinear term repeats a basis matrix at least three times, so the symmetric functional vanishes. Therefore k<=2D is necessary. If r is the rank of the complete contact-row matrix, all A_x are projections of d_x tensor d_x from the symmetric square of its r-dimensional row space. Hence D<=r(r+1)/2, giving

    H nonzero mod3 => k <= r(r+1).

With r_o and r_e the separate ranks on odd/even columns, also k<=2 r_o r_e. This is a true finite-characteristic information budget, not a heuristic count of type patterns. No sufficiency of the rank inequalities is asserted.

## Three archive imports and peer connection

* [March 14 S110e](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665): physical path-fragment support precedes the Walsh sum. Here the exact number of used external edges, not the number of changed physical arcs, forces a saturated matching. No unreviewed formula from that old exploratory script is needed.
* [March 16 S116n12](https://github.com/eliottcassidy2000/math/commit/749cd5c37f270774106a7b4f87b3e4fd235fbf66): crystallization of split arithmetic shores; here the two odd/even contact shores are genuinely separate tensor axes, with a forced common interval refinement. The older crystallization terminology was a motif; (1) is the precise new theorem.
* [July 7 monad S3](https://github.com/eliottcassidy2000/math/commit/1da91024cdeeb29d3f9a7e9ef0a88a713b085bc9): lonely-runner window factoring into core and free-slot routes; the present interval factoring likewise isolates the exact joint residue before using ranks. No lonely-runner theorem follows.
* [Hadamard's twin-type domination result](https://github.com/eliottcassidy2000/each-problem/commit/a2e0ca1a8ff8106557806a0e2692aad366050ef4): a bounded twin bank cannot supply almost all prime witnesses. Here the saturated triangle repair has a stronger exact local type rule and quadratic-rank tariff. [Cauchy's arc-transitive apex palette](https://github.com/eliottcassidy2000/each-problem/commit/e3b6fe8fb2d092a7127424d6ae80063100d1275e) observes one contact degree; (1) shows exactly how many such contact degrees compose across a constrained multi-apex chart.

## Controls and reproducibility

Independent subset DP modulo3: 16 degree pairs k=1, 256 pseudorandom k=2 charts, one k=3 chart (21 physical vertices). Independent unreduced contact-skeleton sum: all those degree pairs plus 50 k=3 and 10 k=4 charts (332 total), all agreeing with (1); residues 0,1,2 occurred 289,22,21 times. The random seed was 193; update uint32 s=(1664525*s+1013904223) mod2^32, take s>>16, contact degree modulo4. For each physical realization use triangle orientation 0->1->2->0, new vertex beats first d labels of each triangle. Choose new/new orientations arbitrarily. The verifier pseudocode below suffices to reproduce the identities on fresh samples; no finite controls are needed as a substitute for the proof.

    DP[1<<v,v]=1
    for S in increasing mask order:
        for v in S:
            for w outside S with v->w:
                DP[S union {w},w] += DP[S,v] mod3
    H = sum_v DP[all,v] mod3

    for each permutation of new names:
      for each permutation p of 2k distinct contact labels:
        intervals = [1,p[0]], [p[1],p[2]], ..., [p[2k-1],2k]
        skip invalid intervals
        contribution = product_i(r_i^2-r_i+1)
        multiply each predecessor count 3-d and successor count d
        accumulate mod3
    compare with (1)

Next: non-saturating odd budgets, and the p>3 replacement of the r_i polynomial by the rooted bin profile of a transitive-automorphism prime module. The exact block contraction may fail outside the special C3 polynomial; preserve the coverage walk and local polynomial as the reusable interface.


**Subsequent collaborative closure (Dec 24):** [Lagrange](https://github.com/eliottcassidy2000/math/blob/48c5c216bdf883c5e4d351c0684e0adeb4ed0792/research/lagrange-saturated-triangle-repair-linear-rank-barrier.md) improved the quadratic rank inequality to k<=3r-1 and proved arbitrary-rank sharpness. My [independent cyclic-return alternative](https://github.com/eliottcassidy2000/each-problem/commit/0af30bb5914fdfceffbe0a5ba94f806fc5be71f6) gives a second sharp family by reduced Laplacian nonvanishing. The earlier type tariff and exact contraction remain unchanged.
