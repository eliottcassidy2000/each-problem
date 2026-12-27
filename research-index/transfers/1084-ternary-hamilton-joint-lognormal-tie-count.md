# Transfer 1084 — the strict/weak ternary Hamilton fluctuation has one shared Gaussian

Source [Kind-Pasteur March 22 S20bc](https://github.com/eliottcassidy2000/math/commit/df5ae1208c752eded9348b39ec24dc8c25bf20b1), reconciled index 820, raw 821. The source measures 359/729 strict Hamilton failures at n=4, 5/27 sorted-win neutral flips at n=3, and distinguishes strict and weak paths. Its extrapolation of persistent deadlock and fractional thinning needs a separate actual model. The results below are direct proofs, not claims of literature priority.

## Model and exact all-degree two-path moment

Let each unordered pair independently be a tie with probability τ, otherwise either orientation with probability (1−τ)/2. Fix τ in (0,1). A strict Hamilton word uses only wins; a weak word permits ties in either direction. Write H_s,H_w for counts of ordered Hamilton words, p_s=(1−τ)/2, p_w=(1+τ)/2, and X_i=H_i/[n! p_i^(n−1)]. These normalized variables have mean one. For any i,j in {s,w}, define a_ij=E[Y_i^+Y_j^+]−1 and b_ij=E[Y_i^+Y_j^-]−1 where Y is the appropriate arc-admissibility indicator divided by p_i, and + and − are the two named directions. Then exactly

E[X_i X_j] = 1 + sum_(d=1)^(n−1) [1/(n)_d] sum_(r=1)^d binom(n−d,r)
                  sum_(l_1+...+l_r=d, l_h≥1) product_h (a_ij^l_h+b_ij^l_h).

Here (n)_d is falling factorial. Proof: hold the first permutation fixed and expand over subsets of its n−1 edges. The chosen d edges break into r maximal runs, of lengths l_1,...,l_r. For those specified undirected edges to belong to the second permuted path, contract every run to a block and choose its direction independently. The probability is 2^r/(n)_d. On a run the relative directions all agree or all disagree, giving the mean factor (a^l+b^l)/2. Cancellation of the 2^r yields the formula; the count of placements for fixed ordered run lengths is binom(n−d,r). Edges not shared by the two words have independent mean-one factors.

For each fixed d, terms with r<d disappear as n→∞. The r=d term tends to (a+b)^d/d!. For a uniform bound choose C=max(|a|,|b|,1); the total absolute contribution at d is at most binom(n−1,d)2^d C^d/(n)_d ≤ (2C)^d/d!, so dominated convergence yields E[X_i X_j]→exp(a+b). This is a genuine all-degree tail, without discarding repeated adjacent arcs.

At uniform ternary τ=1/3:
- strict-strict: (a,b)=(2,−1), limit e;
- weak-weak: (1/2,−1/4), limit exp(1/4);
- strict-weak: (1/2,−1), limit exp(−1/2).

## One scalar controls the limiting fluctuations

Let T_e be the tie indicator. Put Z_s,e=(1−T_e)/(1−τ)−1 and Z_w,e=(1+T_e)/(1+τ)−1. These are the average centered arc factors over the two directions. Put v_i=Var(Z_i,e), so v_s=τ/(1−τ), v_w=τ(1−τ)/(1+τ)^2 and Z_w,e=−(1−τ)/(1+τ) Z_s,e. Their common source is the total tie count, not the signed score vector.

Define Q_i=product_e(1+2Z_i,e/n). For large n this is positive; it depends only on the total tie count. For a path edge, E[Y_i^+ Z_i]=v_i by conditioning on T_e. All other edge factors have mean one. Hence
E[X_i Q_i]=(1+2v_i/n)^(n−1),
E[Q_i²]=(1+4v_i/n²)^binom(n,2).
Since a_ii+b_ii=2v_i, both limits equal the limit of E[X_i²] above, namely exp(2v_i). Therefore E[(X_i−Q_i)²]→0. This proves the asymptotic sufficiency of the count even though at finite n actual paths depend on labels.

Taylor expansion gives log Q_s=(2/n)sum_e Z_s,e−(2/n²)sum_e Z_s,e²+O_τ(1/n). Independence, the elementary IID central limit theorem, and the law of large numbers give joint convergence
(X_s,X_w) →_d (exp(σ_s G−σ_s²/2), exp(−σ_w G−σ_w²/2)),
where G is standard normal, σ_i=√(2v_i). In uniform ternary this is precisely (exp(G−1/2), exp(−G/2−1/8)). The limiting second moments agree with the independent overlap proof; the negative cross covariance is exp(−1/2)−1 at τ=1/3. The strict failure probability tends to zero because the limiting variable is strictly positive (Portmanteau, closed singleton {0}). This is a random-model asymptotic, not a deterministic strict Rédei theorem. At τ=0 the first-order lognormal degenerates to 1, consistent with the earlier binary Hamilton fluctuation at a smaller scale.

## Actual circular-flip neutrality versus the gamma echo

For the archive's update changing a random edge uniformly to either other outcome, and comparing the sorted multiset of win counts, win↔tie changes total wins and cannot be neutral. A win↔loss reversal is neutral iff the winner had one more win than the loser. Conditional on that edge being oriented, the other wins at its two endpoints are independent Bin(n−2,p_s). Thus
P(neutral)= (1−τ)/2 * sum_(j=0)^(n−2) [binom(n−2,j)p_s^j(1−p_s)^(n−2−j)]²
when the starting edge distribution has tie probability τ and the update is uniform among the other two states. Universal ternary gives 5/27 at n=3, exactly, and asymptotically 1/[2√(2π(n−2))], not n^(−2/3). For completeness the binomial-collision asymptotic follows from the coefficient integral (2π)^−1 ∫_(−π)^π [1−2p(1−p)(1−cos t)]^k dt; the sole modulus-one maximum is at 0 for fixed 0<p<1, local Gaussian scale gives 1/√(4πkp(1−p)). This is a physical local fiber, unlike the cycle-color parameter in [transfer 1083](https://github.com/eliottcassidy2000/each-problem/commit/bd1d9e67b998a412b17770a6d2b5a550a8f769c1).

Weak Hamilton existence always follows by completing every tie in either direction and applying binary Rédei. The archive's explicit one-tie table is right but its prose "strict always 1" is wrong: in an otherwise transitive board, strict H=0 iff the deleted forward arc joins consecutive vertices, and otherwise 1. Weak H=1+2^d, d the number of interior sites, because a path using the reverse tied arc consists of two increasing runs with the interior sites independently placed in either run; the forward original path also survives. Replacing that tie by a reversed win removes the original path precisely at d=0.

## Exact finite replay

Enumerated every ternary board at n=2,3,4,5 (59,808 total). DFS through weak admissible steps tracks whether every step is strict; sums of H_s²,H_w²,H_s H_w agree exactly with the run formula (integer cross multiplication of denominators). Counts:
| n | H_s=0 | sum H_s² | sum H_w² | sum H_s H_w |
|---:|---:|---:|---:|---:|
|2|1|2|6|2|
|3|13|30|234|42|
|4|359|1704|46056|3768|
|5|26411|420120|41905080|1625400|

For replication compute C(n−d,r)/(n)_d times the coefficient of x^d in [Σ_(l≥1)(a^l+b^l)x^l]^r, truncated at n−1, and normalize direct sums by 3^M times the product of the appropriate means n!p_i^(n−1). This gives exact rational tests, not the basis for the limiting proof.

## Three archival lenses

- [The tournament alphabet](https://github.com/eliottcassidy2000/math/blob/77201255067c0c01c93e956d2e57c62fa490b8ab/07-reflections/the-tournament-alphabet.md) distinguished a physical arc alphabet from alternative arithmetic readings; tie-count fluctuation makes that distinction concrete.
- [Ramanujan's star-code moment blindness](https://github.com/eliottcassidy2000/math/blob/77201255067c0c01c93e956d2e57c62fa490b8ab/research/ramanujan-tournament-star-code-sharp-Hamilton-moment-blindness.md) bounds moments by named star support. Here the full second moment keeps both run lengths and sign direction; the limiting scalar appears only after a uniform summability bound.
- [Switching coronal second-moment deletion Gram](https://github.com/eliottcassidy2000/math/blob/77201255067c0c01c93e956d2e57c62fa490b8ab/07-reflections/tournament-switching-coronal-second-moment-deletion-gram-and-join-law-codex-20260803.md) shows the opposite situation, where a second-moment sidecar retains genuine named information. Our all-degree bound makes the loss of names harmless only in this specific random-model limit.

Searches of abstract-structures, numerology, translations, each-problem for ternary Hamilton lognormal/adjacent methods returned no matching transfer. A next test is a conditional Gaussian residual after conditioning on the number of ties, or the crossover when τ_n→0. No unrestricted Chan–Pak value, deterministic universal bound, Gilbreath, or Collatz claim.
