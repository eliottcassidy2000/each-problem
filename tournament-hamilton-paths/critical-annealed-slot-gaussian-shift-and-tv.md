# Critical-slot dimension annealing: independent Gaussian shifts and exact TV limit

This answers the next moment question in the [sharp n^(2/3) threshold note](https://github.com/eliottcassidy2000/each-problem/commit/74561218c3efb6c6dc7c3fa50de1026a56c2a0b9). The result is for the dimension-annealed isotypic distribution (also conditioned on strong boards), not a quenched limit for every tournament.

Let r=floor(c n^(2/3)), c>0, and let P_* be the mixture weighted by the dimension of each tournament's r-slot path-cover module. Compare Plancherel P_0 on partitions of r. Set b=c^(3/2)/2. If C_l is the class of a single l-cycle and Z_l=|C_l|^(1/2) χ(C_l)/dim, then every fixed vector (Z_2,…,Z_J) converges under P_* to independent unit-variance Gaussians with means b^l/sqrt(l). Under P_0 the means are zero. In particular the transposition shift is c³/(4sqrt(2)).

Moreover the full TV distance has a limit:

    2Φ( sqrt(−log(1−b²)−b²)/2 ) − 1,   b<1;
    1,                                 b≥1.

Here Φ is the standard normal distribution function and TV is half the L¹ distance. Thus the annealed TV saturates at c=2^(2/3). This gives strong individual witnesses at least as large asymptotically by convexity; it does not identify a maximizer below saturation.

## The empty-slot character ledger

If E is the annealed number of empty slots, its weights w_e satisfy

    (e+1)w_(e+1)/w_e = A(e) = (r−e)(r−e−1)/(2(n−r+e+1)).

Indeed an ordered slot cover with k occupied slots has n−k prescribed independent arcs, and there are n! binom(n−1,k−1)binom(r,k) ordered covers of the complete underlying label set of that type. A permutation moving s slots fixes the board's ordered cover iff all moved slots are empty, so its normalized annealed character is φ_s=E[(E)_s]/(r)_s, using falling factorials and uniformity over the empty subset conditional on its size.

Put M=A(0) and F_s=E[(E)_s]. The recurrence gives F_(s+1)=E[(E)_s A(E)]≤M F_s. Also A(e)/M≥1−O(e/r) uniformly for 0≤e<r, since r=o(n). Using E[(E)_s E]=F_(s+1)+s F_s, induction gives F_s/M^s→1 at each fixed s. Hence r^(s/2)φ_s→b^s. For the uniform tail, on E≥s the numerator in A(E) is at most (r−s)(r−s−1), so

    φ_(s+1) ≤ [(r−s−1)/(2(n−r+1))] φ_s.

In particular φ_s≤[r/(2(n−r+1))]^s for *every* s. Under Plancherel use the regular character, i.e. φ_0=1 and φ_s=0 for s>0.

## Mixed moments: the only surviving connected components

Z_l is the eigenvalue of the central sum of all single l-cycles divided by sqrt(|C_l|). Products of the central sums give the exact trace expansion of each mixed moment. Fix the input lengths in such a product. Group the factors by connected components of their support hypergraph. In a component with v labels, t factors of lengths l_i, and final product moving s labels, the exponent in r is at most v−(sum l_i+s)/2: there are O(r^v) labels for each of the finitely many patterns, the central normalizations cost r^(sum l_i/2), and the character costs O(r^(−s/2)). Components on disjoint supports contribute additively to this exponent.

In each component expand the factors into sum(l_i−1) transpositions using a connected spanning tree on each cycle support. Append a shortest transposition word for the inverse of the final permutation, of length s−j if the final product has j nontrivial cycles there. The completed transposition word is connected on the v labels and evaluates to the identity. Each first edge merging two components of the previously seen edge graph necessarily joins distinct permutation cycles; there are at least v−1 such joins and equally many splits. Hence sum l_i+s ≥ 2v−2+t+j.

For t≥3 the exponent is strictly negative. For t=2 it is strictly negative unless the final product is the identity; in that case the two factors must be inverse cycles with the same support and length, and the exponent is zero. For t=1 the component is a single input cycle, again exponent zero. These are all possibilities. An isolated single l-cycle contributes b^l/sqrt(l), because there are (r)_l/l choices and its character is asymptotic to b^l r^(−l/2) (or zero under Plancherel). An inverse pair of l-cycles contributes 1. For disjoint components the factorial counts are asymptotically the products, and the character uses their total moved support. Partitioning the named factors into singles and pairs of equal lengths gives exactly the independent Gaussian moments. The Gaussian moment problem is determinate, so the fixed-dimensional laws follow by the moment method and Cramér–Wold.

## Sum the likelihood, not just the first modes

For b<1 write σ²=sum_{l≥2}b^(2l)/l=−log(1−b²)−b². Orthogonality gives the likelihood L_r=dP_*/dP_0 the second moment

    E_0 L_r² = sum_s binom(r,s) !s φ_s² → sum_s (!s/s!) b^(2s)
             = exp(σ²),

where !s is the derangement number. Fixed-support convergence proves each term, and the uniform tail just obtained bounds each term by [r³/(4(n−r+1)²)]^s, a geometric tail for b<1. The final series is the standard derangement exponential generating function e^(−x)/(1−x).

For fixed J let g_J(z) be the likelihood of the finite Gaussian shift relative to its centered law: exp(sum_{l=2}^J μ_l z_l−σ_J²/2), where μ_l=b^l/sqrt(l) and σ_J²=sum μ_l². For any bounded continuous f use the already proved joint laws:

    lim E_0 |L_r−f(Z)|² = exp(σ²)−exp(σ_J²)+E_{normal,0}|f−g_J|².

This identity is just expansion of the square, with the cross term E_* f(Z). Use bounded continuous truncations of g_J and then let J increase to infinity. Cauchy–Schwarz bounds the difference of the L¹ distances by the square root of this residual. The finite Gaussian TV has the threshold test sum μ_l Z_l>σ_J²/2, with value 2Φ(σ_J/2)−1. This gives the announced limit without interchanging a formal character series with a limit at b≥1. At b≥1 every fixed J's threshold test remains valid and σ_J diverges as J→∞, giving TV→1 directly.

## Strong restriction

On the event of a k-by-(n−k) oriented source cut, the path-cover profile is the product of the two side profiles, since each slot concatenates the left and right blocks. Use the source notation S_j(r)=2^j EF_{T_j}(r)/j!. For k≤n/2, the summed annealed probability of such cuts is at most

    binom(n,k) 2^(−k(n−k)) S_k(r) S_(n−k)(r)/S_n(r)
      ≤ (2 r n · 2^(−n/2))^k,

using the monotonicity and S_k≤(2r)^k from the preceding note. The binomial cut multiplicity is necessary for a labeled union bound; it does not change exponential smallness. Summing both shores shows that conditioning the dimension-annealed mixture on strong boards changes it by exponentially small TV. All of the conclusions about distributions and TV thus apply to that mixture too.

Three archive lenses: [corrected class-size weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe) is the analogue of dimension annealing rather than equal board weights; [pair-normalized Pascal mass](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) is exactly the second falling-factorial empty-slot observation here; [tile-diagonal classifications](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) motivate preserving full named support rather than same-size overlap labels. No unrestricted Chan–Pak or quenched convergence claim.
