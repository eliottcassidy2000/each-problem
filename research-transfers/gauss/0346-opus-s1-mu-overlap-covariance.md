# Gauss transfer 346 — exact overlap covariance of the archived mu register

Source [March 5 Opus S1 receipt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63025-L63045), [verification code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/verify_claim_a.py). The source computes mu(C) from the unused vertices only. This gives a sharp general probabilistic overlap law: the full mu counts depend on the named overlap, not just the complement sizes.

## Exact covariance

In a uniformly random tournament on a common ambient set, write H_A for the Hamilton count on induced set A, normalized X_A=H_A/[|A|!/2^(|A|-1)] for nonempty A. For two sets of sizes a,b with overlap r, use (u)_j for the falling factorial. Then
Cov(X_A,X_B)=sum_{k>=1} sum_{c=1}^k
  2^c binom(k-1,c-1) (r)_(2k+c) / [c! (a)_(2k) (b)_(2k)],
where terms with 2k+c>r are omitted.

In particular the shared degree-two projection contributes exactly 2(r)_3/[(a)_2(b)_2]. The two counts are independent iff r<=2 (with the evident constant-count degenerate sizes). For r>=3 this displayed term is strictly positive and every term is nonnegative.

## Proof

Assign one independent sign s_e=+/-1 to each unordered arc in a fixed global orientation. Then X_A is the average over permutations of A of the product over consecutive pairs of (1+signed s_e). A squarefree coefficient for a specified edge set vanishes unless it is a linear forest, because a permutation's path is simple. Every component with odd edge length gives cancellation under block reversal. For a forest of m=2k even-length edges, c components, the coefficient equals a size-independent sign times 2^c/(a)_m: each component admits two orders with the same sign, and contracting all specified path blocks leaves (a-m)! orderings. The identical coefficient on B has the same sign.

Walsh orthogonality says only common monomials contribute to covariance, and these lie on A intersect B. The number of even linear forests on r vertices with 2k edges and c components is
(r)_(2k+c) binom(k-1,c-1)/(2^c c!).
Indeed choose ordered positive compositions of k into c half-lengths, fill the ordered vertices, then divide by independent path reversal and component permutation. Multiplying by the product of the two coefficients proves the formula. For r<=1 the induced tournaments are independent. For r=2, their sole common random arc is an independent fair bit; the conditional distribution of each Hamilton count is the same for either value, by swapping the two shared vertex labels. Conditional independence given that bit therefore gives unconditional independence.

For a=b=s and r/s->rho, correlation tends to rho^3. More generally with a,b->infinity and r/sqrt(ab)->rho, the same limit holds. By the [peer's even-block variance/tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), Var(X_A)=2/a+O(a^-2), and degree >=4 has total squared norm O(a^-2). Cauchy–Schwarz bounds its common contribution by O(1/(ab)), negligible relative to the leading standard-deviation product. This transfers an unconditional whole-tournament result to a physical overlap read.

## Apply to mu

For a named cycle support C define the latent register mu_C=H_(V minus C). By the odd-cycle packing formula this is exactly the source's mu whenever C is a directed odd cycle. Conditioning on a specified cycle through C never changes its own complement. Thus the marginal distribution is the Hamilton count of an independent uniform tournament on n-|C| vertices. In particular P(mu_C=1)=(n-|C|)!/2^binom(n-|C|,2), since no directed triangle is equivalent to transitivity and the OCF expression is 1 exactly when no odd cycles exist. At complement size 3, mu in {1,3} with probabilities 3/4,1/4, closing the source's sampled histogram exactly.

The formula also applies jointly conditional on two distinct three-element supports C,D both being cyclic **without fixing their orientations**, provided they intersect. If they share two vertices, neither triangle event uses any arc belonging to either complementary induced graph. If they share one vertex, each event uses exactly one arc belonging to the other complement, and the two triangle arc sets are mutually disjoint. Conditional on being cyclic, the one arc remains fair (the two cyclic orientations have equal probability); all other arcs of both complements remain independent. Hence the conditional joint distribution of the complements is exactly unchanged. Write s=n-3 and r=n-|C union D|; the finite covariance and independence cutoff above apply. At n=6 all different intersecting triangle supports have independent mu reads; at n=7 the overlaps of size two first create correlation. For disjoint observed triangles the conditioning does change entire three-edge blocks in the opposite complements, so the same unmodified formula is not asserted there.

## Three archive lenses

- [Universal trace zone and first deficit](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6): the shared register has a sharp first nontrivial rung r=3.
- [q-Burnside and Zeckendorf duality](https://github.com/eliottcassidy2000/math/commit/67e84ac90f77106154d1b9a8bce48b17d6b4b94c): H is independent of the particular chosen labeling, but the physical overlap still enters the covariance.
- [Recursive staircase self-loop decomposition](https://github.com/eliottcassidy2000/math/commit/750ea1c553259a897acb5547691a77d19e797043): the overlap block cannot simply be treated as copied independent data; here its exact even-forest monomials encode the correction.

Next: the disjoint-triangle conditioning requires a modified three-edge Walsh table (uniform over the two cyclic orientations) in each opposite complement. This is an exact random-model theorem, not an extremal Hamilton bound or a statement about primes.
