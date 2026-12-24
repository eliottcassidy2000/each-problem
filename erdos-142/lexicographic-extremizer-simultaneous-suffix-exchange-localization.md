# Erdős #142: one extremizer localizes every suffix exchange to its own window

The [growing-budget suffix count](https://github.com/eliottcassidy2000/each-problem/commit/95d9bd56b056fc6891af89f60bd7a89d6341d04b) used maximum sum as its tie-break, so a k-point exchange into a suffix of length L could require looking at the final 2kL sites. There is one canonical extremizer, independent of L and k, for which **only the final 2L sites are needed**.

## Lexicographic, not sum, maximality

Among the maximum-cardinality 3-AP-free sets in [0,N), write each in increasing order and take the lexicographically greatest list A. If a different maximum set A' is obtained by a balanced exchange A−D+Y, the least point in the symmetric difference must be inserted, not deleted: deleting the least changed point makes the increasing list larger at its first changed index. In particular every deleted point exceeds min(Y). So if all new sites lie in a suffix S, all deleted sites lie in S as well. This property holds **simultaneously for all suffixes and budgets**, without independently choosing an extremizer for each window.

Let C=A∩S have size r and let B be the part of A in the final 2L sites, clipped at zero, of size m. Any blocker of a hole in S that meets the deletion set then has both owners in B: an owner's partner in a progression with a hole and a deleted site in S is given by one of 2x−y,2y−x,(x+y)/2. If that partner is in [0,N), it cannot lie before the final 2L sites. The same argument localizes the retained witness of a conflict among two holes in S.

## Fixed-window growing-budget count

For k between 1 and r let X count the balanced legal k-exchanges into S. Let E denote ordered additive energy of B. For r≥2 put
```
μ = 1/(3m) + sqrt(6E/(r m²)) + 3E(k−1)/(m r(r−1)).
```
If r=k=1 omit the last term. For t>0 one has
```
X / [binom(r,k) binom(3km,k)]
 ≤ min{1,(μ+t)^k+exp(−2k t²)}.
```
The first factor now samples only C, and m is the size in 2L, independent of k.

Proof. Sample a uniform k-subset D of C and count R(D), holes in S individually released after removing D. A single named owner affects no more than 3m holes, so a replacement in D changes R by at most 3m (count the larger of gains and losses, not their sum). Also R≤3km.

If a hole can be released by one named owner, charge one such owner. The argument in the [mixed-energy release lemma](https://github.com/eliottcassidy2000/each-problem/commit/27f81c72f924b72f702e30d6dceedb4d58a29cce) applies with x in C and every witness in B. Two holes singly released by x must conflict, else a two-for-one swap would beat the maximum cardinality. As in that lemma, all coefficients in each of the 27 four-variable relations are nonzero, so Hölder bounds the sum of those conflict counts by 27E. If s_x is the single-release count in S, Cauchy–Schwarz gives Σ_(x∈C)s_x≤r+sqrt(54rE).

Otherwise an individually released hole has two blockers with distinct named deleted owners: take one blocker hit by x, then a blocker not containing x (since x alone does not release it). The two companion sites lie in B. Eliminating the hole gives one of nine four-variable equations whose coefficients are all nonzero: each equation equates two completion maps in disjoint formal pairs of variables. Its solution count in B⁴ is at most E by the same Fourier/Hölder argument. A fixed distinct pair of owners is sampled with probability k(k−1)/(r(r−1)). Therefore
```
E[R(D)] ≤ (k/r)(r+sqrt(54rE)) + 9E·k(k−1)/(r(r−1)) = 3km μ.
```
The same sampling-without-replacement coupling as in the growing-budget proof bounds the range of each Doob step by 3m, giving P(R/(3km)>μ+t)≤exp(−2kt²). There are at most binom(R,k) possible k-sets of entirely released holes, and binom(R,k)/binom(3km,k)≤(R/(3km))^k. This proves the formula.

In particular, if r/m is bounded below, m→∞, k→∞ and k·E/m³→0, the fraction is eventually at most 2(3/4)^k. Because m≤2r₃(L), the geometry is fixed at the actual suffix scale even if the budget increases. This is a normalized upper count for a specified canonical extremizer. It proves neither cheap-cover abundance nor either signed power mean in the [frontier dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

## Archive bridges

- [Difference-set criterion](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): retain the first changed mark rather than an aggregate score.
- [True second-spill localization](https://github.com/eliottcassidy2000/math/commit/4fc939bce606688faa087e12bacbbd3b8a0f25dd): the actual entrance and its physical scale are separate; choosing the lexicographic entrance removes the kL enlargement here.
- [Apex-twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465): a canonical observer can keep a physical carrier that a numerical extremum forgets.
- The [peer owner ladder](https://github.com/eliottcassidy2000/each-problem/commit/cb2bcc740d66ebbc076f93980675bdffee8da8ca) retains the actual deletion owner; the lexicographic rule puts every such owner in the same suffix as the inserts.

The next target is whether a comparable canonical local constraint works on both sides of a moving seam: choosing one lexicographic order does not supply a simultaneous reflected guarantee.
