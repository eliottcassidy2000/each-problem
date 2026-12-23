# The angular comparator has an exact strong Hamilton-count floor

Archive 5910. [Source quadratic stress and partial 63 obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/quadratic_stress_partial_63_obstruction_20261208/README.md) shows the angular comparator is a cut of a transitive tournament and gives a one-triangle lower bound 1+2^(n−3). Retain the entire marked triangle replacement rather than only its supersets.

**Theorem.** Every nontransitive angular-comparator tournament on n≥3 distinct nonparallel rays is strong, and
```
H ≥ 1 + 2^(n−2).
```
Equality holds exactly for the cyclic blow-up C3[TT_(n−2),1,1] up to isomorphism. Thus there is a unique minimum strong isomorphism class in this architecture at each n. On a fixed linear angular order, modulo global sign, exactly n cut words attain this minimum at n≥4 (one at n3). In particular no n≥8 angular board can have H≤63, and the source's finite cutoff can be reduced by one order. This is not a lower bound for all strong tournaments.

## 1. Every outside vertex supplies a second triangle

Take any cyclic angular triangle Δ. Its three rays cannot all fit in an open semicircle. Therefore no outside vertex beats all or loses to all three (its outgoing and incoming angular half-planes would force exactly such containment). In a cyclic triangle, any nonconstant adjacency pattern from a new vertex gives exactly one cyclic triangle containing the new vertex and two old vertices; verify the six patterns on three cyclically ordered sites. In particular every outside vertex attaches to Δ in both directions, hence the entire tournament is strong.

More importantly, for EVERY subset S of the n−3 outside sites choose an odd cyclic subset as follows:
- |S| even: take all of Δ together with S;
- |S| odd: choose one w∈S and its unique cyclic replacement triangle, so keep the two base vertices belonging to that triangle together with ALL of S.

Each resulting subset contains a cyclic triangle. All cyclic angular gaps of that triangle are strictly less than π; adjoining more rays preserves that property, so the cyclic angular order of the subset itself is a directed Hamilton cycle of that subset. (There may be additional cycles, which only strengthen the bound.) The chosen subsets are distinct because their outside part is exactly S, and each has odd cardinality. Hence at least 2^(n−3) actual nontrivial directed odd cycles. The positive Rédei–Berge expansion gives H≥1+2·2^(n−3)=1+2^(n−2). This is independent of the stress amplitude or its rational calibration.

## 2. Equality reads the run structure, not just the total

Write the oriented cut as a binary sign word in the linear order of the underlying half-plane rays, with arcs forward for equal signs, backward for unequal signs. A triple is cyclic exactly when its signs are ABA or BAB (first and last equal, middle opposite). In the construction above exactly n−2 selected odd subsets of size3 occur (the base itself and each singleton outer S); equality of H therefore forces the tournament to have exactly n−2 directed triangles, with no extra odd cycles or disjoint packing contributions beyond the one chosen per S.

If the sign word has at least five alternating runs, choose one vertex from each of five successive runs: their word ABABA has five cyclic triangles (direct count), already two above the size-five lower floor. Every other vertex creates at least one new triangle with two of one fixed triangle in those five vertices, hence c3≥5+n−5=n, contradicting n−2. A word with exactly four runs can be cyclically re-rooted by moving its first run to the end and flipping its signs: each pair crossing the cut reverses order and sign equality at once, so tournament unchanged; the moved run merges with the last. Thus every equality case admits a three-run representation A^a B^b A^c with a,b,c≥1. Its tournament is the cyclic blow-up of three transitive blocks and c3=abc. For positive integers,
```
abc ≥ a+b+c−2,
```
equality iff at least two of a,b,c are1: subtract and expand in a−1,b−1,c−1, obtaining sum of all pair products and triple product. Therefore at equality the shape is precisely the claimed two-singleton blow-up. Conversely in that blow-up every nontrivial directed cycle contains both singleton blocks, and for each chosen nonempty subset of the long block it has exactly one directed cycle (the unique increasing Hamilton path within that transitive block). Its odd ones choose an odd number of long sites, giving 2^(n−3); no two cycles are disjoint. Thus H is exactly the bound.

## 3. Count of physical minimum words
Introduce the circular list of n places between consecutive sign entries, with a change marked on internal gaps when signs differ, and at the closing gap when the end signs are the SAME (the twist from half-plane re-rooting). The number of marked gaps is always odd, and every odd subset of gaps determines exactly one sign word up to global sign. Re-rooting and flipping the moved prefix is cyclic rotation of this gap register. A single marked gap yields a transitive board; three marked gaps give a cyclic blow-up with the three intermark distances as block sizes. Equality requires two distances1, so the three marks are three consecutive circular gaps. At n≥4 there are n such triple sets, at n3 just one. This is an exact labeled-cut count, not n different isomorphism classes.

## 4. Replay and connections
Exhaustive literal Hamilton subset DP for every sign word at orders 3 through10 (modulo global sign), checking strongness, counts and minimum multiplicities, confirms the formula. The underlying proof uses no finite threshold; a sharper 63 exclusion follows immediately (n8 minimum65).

The [three-run two-orbit boundary](hadamard-archive-5904-two-orbit-three-run-floor.md) exploits the missing interleaving that the bare block product forgets; [Frobenius marked repair](../pollock-conjectures/hadamard-archive-5898-frobenius-marked-plane-repair.md) retains exact named pairs instead of subset size; [projective small-deficit repair](hadamard-archive-5906-projective-small-deficit-completion.md) keeps physical cycles already present and identifies unique new ones. Peer Parmenides's triangle projection of random Hamilton-count fluctuations is a bulk analogue, while here the marked triangle yields a pointwise extremal theorem; Cauchy S202 bounds strong cores with a named small arc sector. The constructive next direction is to leave the single angular determinant comparator by using a marked multi-site response. Adding arbitrary stress sites or merely changing their radial amplitudes cannot lower this strong count floor.
