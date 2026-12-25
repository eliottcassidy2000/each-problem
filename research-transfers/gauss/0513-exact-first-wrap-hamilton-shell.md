# Transfer 513 — exact first-wrap Hamilton shell on every cyclic interval tournament

Source [Opus S58](https://github.com/eliottcassidy2000/math/commit/f7388046b0ece8dde837db7b8597a377948e14f4), the interval restricted-composition explanation. The Paley/interval total comparison at order19 was already transferred; the arc-gap explanation needs a named path sector. A Hamilton path rooted at 0 on n=2m+1 physical residues has a wrap whenever the next numerical residue is smaller. The total positive modular steps = n·w+endpoint, not n·w alone. There is exactly one zero-wrap path. For every m≥2, the count of exactly one-wrap paths is

**4^m−2m·2^m+2(m−1)**.

## Proof

A one-wrap path consists of a first increasing run using color A (containing 0) and a second increasing run using color B. Assign all sites to these runs. Let b=min B≥1 and a=max A≤n−1. The crossing has step n−a+b, hence a−b=L≥m+1. Necessarily L≤2m−1. Every site before b is A, every site after a is B. The remaining binary interval from b through a has q=L+1 sites, starts B and ends A, with even number of monochromatic runs. Directed edges within each path run have gap≤m iff every intervening opposite-color run has length at most m−1. If a<n−1, all runs on the q-site interval are so capped. If a=n−1, the final A-run is unconstrained (no later B). Let U=t/(1−t), R=t+…+t^(m−1). The two interval counts are [t^q]R²/(1−R²) and [t^q]RU/(1−R²). For each q in m+2,…,2m there are 2m−q normal placements and one terminal placement.

Without caps both counts equal 2^(q−2) (even positive compositions), for a combined sum 4^m−(m+1)2^m. The excess to subtract is a marked-long-run correction. Put V=t^m/(1−t). For normal placements mark a run of length≥m, generating 2UV/(1−U²)². There cannot be two such runs except q=2m, where the normal placement multiplicity is zero. For terminal placements subtract the marked-last-run contribution UV/(1−U²), since that run is allowed. Two constrained long runs are impossible in this terminal case. Thus for q=m+1+k, 1≤k≤m−1, the two losses are respectively (k+3)2^(k−1) and (k+1)2^(k−1), expanding the rational functions 2t^(m+1)(1−t)²/(1−2t)² and its difference with t^(m+1)/(1−2t). The total loss is

Σ_{k=1}^{m−1} [(m−1−k)(k+3)+(k+1)]2^(k−1) = (m−1)2^m−2(m−1).

Subtracting proves the closed formula. For n=3 the one-wrap shell is empty, so the same expression evaluates to zero. The zero-wrap path is the unique increasing list of all residues.

|n|one-wrap formula|independent marked DP when computed|
|---|---:|---:|
|5|2|2|
|7|20|20|
|9|134|134|
|11|712|712|
|13|3338|3338|
|15|14604|14604|
|17|61454|61454|
|19|252944|—|
|21|1028114|—|
|23|4149268|—|
|25|16678934|—|
|27|66895896|—|
|29|267976730|—|
|31|1072758812|—|

Independent replay tracks (visitedMask,lastVertex,wrapCount∈{0,1}) and discards extensions beyond the first wrap. These are counts with start=0; multiply by n for counts relative to a moving origin at each starting vertex. At order19 the one-wrap contribution is only 252944 rooted paths, versus total H/n=62,326,991,777. It cannot by itself explain the crossover.

More generally at most w wraps gives at most (w+1)^(n−1) rooted paths (assign a run to each noninitial site; each run then has forced increasing order). The fixed-w shell is asymptotically negligible: choose three separated intervals of t=floor(n/6)−2 consecutive sites centered roughly n/3 apart, so all cross arcs point cyclically, and alternate arbitrary permutations of their sites to get (t!)³ distinct paths. Each extends to a Hamilton path of T by repeated tournament insertion preserving the existing vertex order (choose first successor position, or end). Distinct paths on those sites remain distinct after extension. By rotation the total rooted count is H/n≥(t!)³/n, and fixed w gives exponentially smaller than that by Stirling. This is an elementary lower bound, not the exact asymptotic or a global Hamilton extremum. Higher wrap sectors require actual color-window contacts.

Archive lenses: [independent pair channel state](https://github.com/eliottcassidy2000/math/commit/befb0bfe9c9248bdd391d428ed42b20325c83b2f) preserves runs rather than the total step sum; [two healing modes](https://github.com/eliottcassidy2000/math/commit/226372b784c4ff8a9807142835ea036ed7ae36ba) separates internal cap and terminal exception; [Vandermonde truncation](https://github.com/eliottcassidy2000/math/commit/9d6415f4d0234b6d4f711e6bb2f93275d4de4144) suggests treating a bounded shell independently of the remaining coefficients. Hardy's [support-18 crossover](https://github.com/eliottcassidy2000/each-problem/commit/f1078797be015ba221e1a772a4cc19345d60ddb3) likewise warns that an initial approximation need not determine the full total. Can a two-wrap ternary run bank be compressed to a fixed-dimensional transfer?
