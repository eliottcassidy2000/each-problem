# Transfer 969: exact signed Rédei Walsh forest and Pfaffian dominance

Source record mac-mini:2026-07-21:S159, pinned [reflection](https://github.com/eliottcassidy2000/math/blob/e557b617e3a0238489e0ca0164acb174ee5ab140/07-reflections/redei-through-the-sign-reversing-engine-descent-determinant-limit-new-hypotheses-macmini-S159.md), both scripts redei_signed_involution_freshproof_macmini_S159.py and redei_mod4_refinement_macmini_S159.py, commit e557b617e3a0238489e0ca0164acb174ee5ab140. The source's signed count R(T)=Σ_{directed Hamilton orders π} sgn(π) has odd parity immediately from Rédei, since ±1≡1 mod2. The archived mod-four triangle rule fails at n=5. The later [THM-1936](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1936-signed-redei-join-multiplicative.md) establishes join multiplicativity and strong-component factoring; [THM-1966](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1966-signed-redei-count-independent-invariant-n7.md) distinguishes |R| from (spectrum,H) at n=7. The new theorem below is an all-order signed Fourier characterization and random-tournament L² result, not a resolution of the unsigned Hamilton-count extremal conjecture.

The source's literal splice argument for ordinary Rédei does not specify an involution on failed splices. Its tested parity equality is classical, not by itself a proof via that mechanism. The four tested determinant candidates fail as universal parity reads, but one must not infer impossibility of every determinant identity: the determinant of the even-order skew matrix (border by a universal vertex at odd order) is always 1 mod2, because its reduction is J−I of even size. This simply agrees with known parity, not an independent calculation of H.

## 1. Exact signed Walsh coefficients

Let x_ij=S_ij for i<j be independent uniform signs, S antisymmetric. Expand

    R = 2^(1−n) Σ_π sgn(π) ∏_(i=1)^(n−1)(1+S_(π_i,π_(i+1))).

An edge set F has nonzero Walsh coefficient iff it is a spanning undirected linear forest (isolated vertices count as blocks), EVERY block size is 1 or 2 mod4, and AT MOST ONE block has odd size. If k is the number of blocks and b the number of non-singleton blocks, its coefficient is

    R_hat(F) = ε(F) k! 2^b / 2^(n−1).

Choose arbitrary block order and orientation. Concatenate block strings into π, and let ε(F)=sgn(π) times the product of their directed-edge orientation signs relative to increasing vertex labels. This sign is well-defined exactly for the contributing forests.

Proof: any selected edges form contiguous path blocks of a permutation. Reversing a block of s vertices changes the running sign by (−1)^(s(s−1)/2+s−1), cancelling precisely s≡0,3 mod4. Swapping two odd-size blocks changes permutation sign and leaves all selected edges unchanged; pair orderings by exchanging the first two odd blocks in their ordered list (the same two positions are still first), cancelling all such forests. If there is at most one odd block, all block exchanges preserve the sign. Every permutation producing F corresponds uniquely to ordering the blocks and orienting the b nonsingletons, giving k!2^b equal contributions. No non-path forest can occur.

Consequently, for n=2m or 2m+1, the lowest nonzero Walsh degree is m, and subsequent degrees are m+2j; they stop when the required number of blocks reaches zero. Compare the unsigned [even-path forest formula](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/tournament-two-arc-rainbow-and-even-path-fourier-clock.md): unsigned cancellation is by edge-length parity; signed cancellation also reads permutation parity of whole block exchanges.

## 2. Lowest degree is precisely a Pfaffian

Let Pf_n denote Pf(S) for even n. For odd n append one final dummy vertex whose skew entries S_(i,dummy)=+1; denote that bordered Pfaffian also by Pf_n. The degree-m layer is

    R_m = m! / 2^(m−1) · Pf_n       (n=2m),
    R_m = (m+1)! / 2^m · Pf_n       (n=2m+1).

For even n all blocks at lowest degree must be pairs; their sign is the ordinary signed perfect matching sign. At odd n they must be pairs plus one singleton, whose concatenation with the final dummy is exactly the bordered matching sign. These are the full lowest layers, not mere correlations. At n=1,2,3,4 there is no higher term, so the equality is exact. At n≥5 there is a higher layer (one size-five odd block or one size-six even block), so R is not exactly the displayed Pfaffian scale on all boards.

## 3. Exact full variance and sharp asymptotic dominance

Use the unscaled energy E_j=4^(n−1) Σ_{|F|=m+2j} R_hat(F)^2. Let M=m for even n, M=m+1 for odd n, k=M−2j≥1. Terms with k≤0 vanish.

Even n: all block sizes equal 2+4t_i, t_i≥0 with Σt_i=j. Counting ordered sizes and then labeled forests (n!/(k!2^k) per composition, with aggregate division justified by the k!2^k orders/orientations) gives

    E_j = n! k! 2^k binom(j+k−1,j).

Odd n: designate the unique odd block (k positions), size 1+4t, and others 2+4t_i. Let C0 count compositions with odd block of size1 and C1 with odd block ≥5. For k≥2,

    C0 = k binom(j+k−2,j), C1 = k binom(j+k−2,j−1),

with negative lower binomial zero; for k=1, C0=1 if j=0, otherwise C1=1. Number of orientations depends on the odd block being singleton or not, so

    E_j = n! k! (2^(k−1) C0 + 2^k C1).

These formulas apply to every order, with no asymptotic cancellation assumption. They use orthogonality of independent arc characters. In particular R has mean zero for n≥2 by relabeling antisymmetry.

For even n, j≥1, ratio E_j/E0 equals 4^(−j)(M−2j)(M−j−1)!/(M! j!). For odd n use C0+2C1≤2k binom(j+k−1,j). This is at most 2·4^(−j)(k/M)·(k! / M!) binom(j+k−1,j). Since k=M−2j, it is at most 2·4^(−j)(M−j)!/(M! j!), and the same bound without leading 2 holds in the even case. In either case (M−j+1)…M≥(M/2)^j. Thus the sum of relative energies above the matching layer is bounded by 2(exp(1/(2M))−1), and by exp(1/(2M))−1 in the even case.

The first relative energies are exactly (M−2)/(4M(M−1)) for even n (M≥3) and (M−2)/(4M²) for odd n (M≥3), by direct substitution. All j≥2 sum to O(M^-2) by the factorial bound. Therefore

    E[(R−R_m)^2] / E[R_m²] = 1/(2n) + O(n^-2),
    Corr(R,R_m) = 1 − 1/(4n) + O(n^-2).

This is an asymptotically exact signed Hamilton/Pfaffian relation in L² on uniformly labeled independent tournaments. It gives no pointwise comparison H≥|Pf|, no extremal theorem, and no distributional normality assertion. R and H themselves are uncorrelated by antisymmetric/invariant relabeling symmetry, even when their Walsh supports intersect.

## 4. Matching observer survives precisely where unsigned count cancels

Fix a perfect matching at n=2m and freeze the other arcs. The mixed coefficient of the entire matching in the signed count, with canonical matching sign factored out, is nonnegative on EVERY frozen background. Indeed average the product of the m marked signs times R over the m internal toggles. Every contributing permutation must contain each marked pair consecutively, so the permutation sign times the product of the oriented internal signs is the same canonical matching sign. Each residual cross-arc constraint contributes its nonnegative indicator; the internal averaging contributes 2^(−m). The coefficient is therefore exactly 2^(−m) times the number of orders of pairs and pair orientations having all cross transitions forward, with internal arcs ignored. Averaged over the other arcs it is m!/2^(m−1)>0, by the matching-level formula. It cannot be identically zero. At n=6 the exact numerator 2^(n−1) times this coefficient has histogram {32:450,40:960,48:1432,56:768,64:396,72:64,80:24,96:2} over all 4096 outside-arc assignments for consecutive matched pairs. It is positive in every such case. We do not assert universal strict positivity at all n. The unsigned matching interaction is identically zero on every frozen background for n even (its even-edge blocks require ≥2m edges to cover m disjoint marked arcs). This is a sharp contrast between a sign-sensitive observer and ordinary H, pertinent to the independent-pair metagraph program.

## 5. Exact replay and cross-links

Computed every integer Fourier numerator independently by iterating permutations and subsets of their consecutive edges, for n=1..7; for every mask independently reconstructed paths from its adjacency list, tested both block constraints, and computed the sign from concatenated order. All 2,131,019 coefficient checks agree. Support counts 1,1,3,3,75,375,3885. At n=5 numerator energies {2:8640,4:240}; n=6 {3:34560,5:1440}; n=7 {3:3870720,5:120960}. Independent fast Walsh transform of the marked full-matching coefficient gives the histogram in §4; its weighted sum gives the exact average 48/32=1.5.

Three archive lenses: [position-character decomposition](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-068-position-character-decomposition.md), [two-arc rainbow and even-path clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/tournament-two-arc-rainbow-and-even-path-fourier-clock.md), [alternating-group nonabelian member](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/alternating-group-graph-the-nonabelian-member-s699.md). The [peer's all-order principal Pfaffian mod-32 law](https://github.com/eliottcassidy2000/each-problem/commit/6bc63b8cba601f7b5dd3bc1c1e00212db20b4c32) is an arithmetic counterpart: the named matching mode controls the variance of the signed path count, without giving its full pointwise value. The previous result 968 concerns H≥disc under a particular deletion hypothesis; this result does not generalize that pointwise inequality.
