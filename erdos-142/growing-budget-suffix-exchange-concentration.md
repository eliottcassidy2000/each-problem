# Erdős #142: exponentially sparse growing-budget suffix exchanges

This extends the [fixed-k exchange count](https://github.com/eliottcassidy2000/each-problem/commit/fac035b819065cb3a627976984195a3de6d3616b) to a growing budget in a **normalized** sense. It controls the fraction of an explicit exchange envelope, not either signed mean in [the dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

Take A⊂[0,N) of maximum 3-AP-free cardinality and, among those, maximum sum. Fix suffix S of length L, k≥1, and let C and B be A's intersections with the final kL and 2kL sites, clipped to the interval. Put m=|B|, η=E(B)/m³ with the usual ordered additive energy. If m<k there are no legal balanced exchanges of size k into S. Otherwise, let X be their number, and set

    μ = 1/(3m) + √(6η) + 3kη.
    X / [binom(m,k) binom(3km,k)] ≤ min(1,(μ+t)^k+exp(−2kt²))     (t>0).

In particular when k→∞ and kη→0 the fraction is at most 2(3/4)^k eventually. This applies conditionally on the measured local η; the AP-free energy dilution lemma guarantees some slowly growing ranges, not a specific uniform power of N.

## Localization and expected release

For an exchange A−D+Y with Y⊂S and |D|=|Y|=k, maximal sum implies D⊂C. Each inserted hole had a blocker pair, every blocker is hit by D, and any companion of a named deleted owner lies in B. These are the original localization statements; in particular the three completion maps are 2x−y,2y−x,(x+y)/2.

Sample D uniformly among k-subsets of B, allowing extra subsets that are not contained in C. Define R(D) as the number of holes in S individually released after deleting D∩C. An owner in C can lie in blockers of at most 3m such holes, hence 0≤R≤3km. If a hole is singly released by a sampled owner, charge one of the possible single swaps. The [local conflict-energy proof](https://github.com/eliottcassidy2000/each-problem/commit/27f81c72f924b72f702e30d6dceedb4d58a29cce) bounds their total by m+√(54mE); all terms localize in B, since a legal single swap into S can only delete to the right of its inserted hole by maximal sum. A conflict with both singly released holes in S also has its retained witness within the final 2L sites. Each named owner is sampled with probability k/m.

Otherwise choose a blocker with sampled owner x. Since x alone does not release the hole, choose an original blocker avoiding x and one of its sampled owners z; x≠z. Eliminating the hole from the two named affine equations gives one of nine four-variable nonzero-coefficient equations. As in the fixed-k proof, there are at most E(B) solutions per equation by Hölder, and each determines the hole. Each distinct pair of owners is sampled with probability k(k−1)/(m(m−1)) (take zero for k=1). A union bound yields

    E R ≤ (k/m)(m+√(54mE)) + 9E·k(k−1)/(m(m−1)) ≤ 3km μ.

No independence of blocker witnesses is assumed.

## Concentration and actual exchanges

Replacing one member of D changes R by at most 3m: each gain or loss needs the newly added or removed owner, and each such owner has at most 3m possible holes. Expose a uniform ordered sample without replacement. Conditional on two choices x,y at the next step, couple the remaining samples by swapping x and y in the unused pool. The completed subsets then agree or differ by one exchange. Thus each Doob martingale step has conditional range of length at most 3m. Hoeffding's martingale argument gives Pr(R/(3km)>μ+t)≤exp(−2kt²).

For each D, the number of legal Y is at most binom(R(D),k), since individual release is necessary even when further conflicts remain. The ratio binom(R,k)/binom(3km,k) is ≤(R/(3km))^k. Split by the concentration threshold to get the claimed inequality. For μ≤1/4 take t=1/2. This is an exponentially small *success fraction against the a priori released-hole budget*, not an upper bound exponential in k relative to r₃(L)^(2k) without additional local-size control.

Three archive lenses: [S170's guard-reset rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S170.md) separates changing a continuation from replacing the entire state; here a single replacement has a bounded affected footprint. [S181's multiport defect transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S181.md) keeps two named witnesses rather than treating two deficits as independent. [S253's lifted collision directions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S253.md) distinguish a relaxed candidate from an actual lift; we count every individually released hole while admitting the genuine exchange is a stricter test. The [peer's physical owner ladder](https://github.com/eliottcassidy2000/each-problem/commit/cb2bcc740d66ebbc076f93980675bdffee8da8ca) keeps exactly the deleted owner that makes the bounded-change argument work.
