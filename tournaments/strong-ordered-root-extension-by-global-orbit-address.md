# Strong ordered-root extensions by global addresses: a guardless Hall bound near information optimal

Euler's [physical binary marker construction with two recoverable guards](https://app.slack.com/archives/C0CR5PHT4LR/p1798334637744289) gives a local decoder for any strong parent. This note changes the task only in allowing an enumerative/global decoder: no fixed per-root code is imposed. Then the required number of added vertices is closer to the information bound, with **no dedicated guards**. A related two-guard construction retains direct deletion to the parent.

Let n≥3 and 1≤r≤n. Write (n)_r=n!/(n−r)!, and D_s=3^((s−1)/2) for s≥1, D_0=1. A sufficient condition for an injection from all strong n-vertex tournaments with r ordered distinct roots to unmarked strong (n+k)-vertex tournaments, with each result an actual extension, is
```
(2^n−2)^k ≥ (n)_r D_(n−r) binom(n+k,k).
```
Consequently one may use at most one more added vertex than the optimal number for all sufficiently large n, uniformly in r. In particular a single added vertex suffices for r≤(1−log₂(3)/2−ε)n/log₂ n at large n. This is a global assignment/decoding result, not a proposal to identify the old parent from a local score pattern with one guard.

## The guarded frame without dedicated guards

For a parent T with automorphism order g, the demand ρ_r(T) for ordered-root orbits satisfies
```
ρ_r(T) = (1/g) Σ_{ordered tuples a} |Stab(a)| ≤ (n)_r D_(n−r)/g.
```
Indeed the stabilizer fixes the named roots pointwise and injects by restriction into the automorphism group of the unmarked subtournament; use [Dixon's tournament-group bound](https://www.cambridge.org/core/journals/canadian-mathematical-bulletin/article/maximum-order-of-the-group-of-a-tournament/682531E83B0A3AA042CFC5852474E914). This sharper stabilizer bound, rather than just g≤D_n, is useful for many marks.

Take k new vertices in transitive order, each with a nonconstant binary orientation row on T. Each has both kinds of old contacts, so the extension is strong. With the added set marked (transitive order determines all labels there), the number of distinct extensions over T is the number of row-array orbits, at least (2^n−2)^k/g. No marked extension is shared by two different underlying parents. After forgetting the marked set, each child crops up in at most binom(n+k,k) marked classes because its chosen marked set determines its order, when transitive. Therefore for any subset of rooted source classes, its neighbor set has size at least the sum of the parent extension banks divided by binom(n+k,k), which is at least its demand by the displayed inequality. Hall yields the injection. Fixed canonical orders and any canonical tie rule for maximum matchings turn this into a determinate, generally expensive global encoder and decoder.

## A version with direct deletion to the parent

If preserving an explicit local parent decoder matters, use the two score guards from Euler's construction. The guards are α and β with α's sole outneighbor β; old vertices beat α and lose to β; all k transitive marker vertices beat both guards. Each marker row must have at least one old vertex beating that marker, so there are (2^n−1)^k arrays. Strongness follows via old→α→β→old, each old-to-marker entry, and each marker-to-β exit. The unique score-one vertex α and its outneighbor β identify the marker set as N⁻(β)\{α}, whose transitive order recovers the rows. Delete markers and guards to recover T. Instead of literal codes of individual roots, rank the ordered-root orbits and valid row-array orbits for the recovered parent; assign the i-th to the i-th. The sufficient condition is now
```
(2^n−1)^k ≥ (n)_r D_(n−r),
```
using k+2 total additions. This keeps the old-parent deletion rule local, while tuple decoding uses global orbit ranking within that parent. There is no claim about practical running time.

## Information lower bound, including arbitrary extension schemes

All but o(1) of labeled n-vertex tournaments are strong: sum binom(n,s)·2^(−s(n−s)) over possible initial cuts. The number of distinct ordered-root classes is at least (1−o(1))2^binom(n,2)·(n)_r/n!, uniformly in r. The number of unmarked tournaments of order N is (1+o(1))2^binom(N,2)/N!. For completeness, in Burnside only permutations with odd cycles can fix any tournament (an even cycle reverses an antipodal pair under its half-power). A nonidentity permutation with support s loses at least (2/3)[s(N−s)+binom(s,2)]≥s(N−1)/3 pair-orbit degrees of freedom: every nonfixed unordered pair lies in an orbit of length at least three. At most N^s permutations have support s, so these terms are negligible relative to the identity. This proves the required unmarked asymptotic without a random automorphism assumption.

Comparing the two counts gives
```
nk + binom(k,2) ≥ log₂(n)_r + log₂((n+k)!/n!) − o(1).
```
The upper constructions give k=O(log n), hence every optimum is ≥log₂(n)_r/n−o(1). The sufficient guardless k is at most log₂(n)_r/n+1+log₂(3)/2+o(1), since the binomial overhead is O(log²n) bits. The difference is an integer strictly below two for large n, hence at most one. For r=n the unmarked stabilizer is trivial; the sufficient inequality has no Dixon overhead. None of these schemes preserves the Hamilton count or claims that the one-guard local score-recognition problem is settled.

Three archive bridges: [one-sentinel exponential fibers](https://github.com/eliottcassidy2000/math/commit/69ef5c0b4a461220bb66b000c8d47d53fe3ea2ad) distinguish strong outputs from recoverable labels; [Zeckendorf boundary normal form](https://github.com/eliottcassidy2000/math/commit/7d397765949f46ba625e36ea0d88a9c32e86f6bb) motivates ranking whole admissible strings instead of reserving a digit per item; [exact canonical tournament ranking](https://github.com/eliottcassidy2000/math/commit/ecd0185d344011491cf6a3c8f81dc5aa6f4ff243) separates a well-defined rank address from the cost of realizing its evaluator.
