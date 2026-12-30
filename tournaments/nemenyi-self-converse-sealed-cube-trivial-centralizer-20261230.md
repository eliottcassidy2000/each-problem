# Generic sealed self-converse cubes are genuine unmarked cubes; sharp component asymptotic

This strengthens [Transfer 1383](https://github.com/eliottcassidy2000/each-problem/commit/004dec9ae55a4da36b7461e0b81ffa9dfb6c2543). Retain n=2m or 2m+1, fixed anti-involution α, m antipodal edges and d=(binom(n,2)−m)/2 exterior independent signs. Let G=C_{S_n}(α), |G|=2^m m!, acting on oriented exterior assignments. We prove that its stabilizer is trivial with exponentially high probability, and that its expected size equals 1+2^(−Ω(n)).

For g∈G, g≠1, let k=|supp g| and t=#{i:g i=α i}. If g stabilizes ANY exterior assignment, t≤2. Indeed if two such sites i,j belong to different α-pairs (including the fixed singleton, if odd), then e={i,j} is exterior and g maps it to αe. The required orientation-preserving g action contradicts the orientation-reversing α action on this edge. Thus all sites counted by t must lie in a single α-orbit. If t>2 the stabilizer probability is zero.

For t≤2 count physical exterior edges whose α-orbit is moved by g. Since g commutes with α, each α-orbit is carried to another α-orbit of the same size. Put k=|supp g|; its complement is α-invariant. If k≤n/2, at least k(n−k−1) cross edges from moved sites to fixed non-root sites have g e≠e and g e≠α e (g fixes one endpoint and α moves it); all these edges are exterior. Thus at least kn/2−k physical edges move α-orbit. If k>n/2, at least k(n−k/2−1) unordered edges have g e≠e, as only pairs of fixed vertices or a 2-cycle can be setwise fixed. Among these, g e=αe implies αg fixes the unordered edge, so the number is at most binom(t,2)+(n−t)/2≤1+n/2. Discard additionally the at most m α-fixed edges. At least kn/2−k−n−1 exterior physical edges remain with moved α-orbit. For n≥16, in both cases a safe common lower bound is kn/4 (for k>n/2, k+n+1≤kn/4 once n≥16; for smaller k the first estimate suffices).

Every exterior α-orbit has two physical edges, so g moves at least kn/8 independent bit positions. Its induced permutation on those positions requires rank at least half the moved count, since a permutation cycle of length l≥2 imposes l−1 independent equalities; the signs in the constraints only change consistency. Consequently P(g fixes exterior)≤2^(−kn/16) whenever possible. The number of permutations with support k is ≤n^k, so
    E(|Stab_G|−1) = Σ_{g≠1}P(g fixes exterior) ≤ Σ_{k≥1} n^k 2^(−kn/16) = 2^(−Ω(n)).
This proves both typical triviality and a bound on stabilizer-weighted rarity, not just a statement about labeled boards.

## Sharp asymptotics on the actual SC graph

Let X be the set of 2^d exterior assignments. From the sealed exterior theorem the unsealed fraction is 2^(−Ω(n)). Let X_bad be the union of unsealed and nontrivial-stabilizer exteriors. The number of G-orbits of bad exteriors is
    |G|^-1 Σ_{x∈X_bad}|Stab_G(x)|
 ≤ (2^d/|G|)[P(X_bad)+E(|Stab_G|−1)]
 = (2^d/|G|)2^(−Ω(n)).
The same orbit formula on all X gives (1+2^(−Ω(n)))2^d/|G| orbits. For each good orbit, its full ordinary unmarked SC component is a literal hypercube Q_m: the seal prevents other exteriors or changing anti-maps, and trivial exterior stabilizer prevents ANY two internal sign choices in that cube from becoming isomorphic. Each exterior orbit, good or bad, gives a connected image of its internal cube, so the total number of ordinary SC components lies between the number of good exterior orbits and the number of all exterior orbits. Every SC class occurs in some chart, and a good exterior orbit gives exactly 2^m distinct classes, while a bad orbit gives at most 2^m. Therefore
    K_n = (1+O(2^(−c n))) 2^d/(2^m m!),
    SC_n = (1+O(2^(−c n))) 2^(d+m)/(2^m m!), 
for some absolute c>0 and sufficiently large n. In particular K_n/SC_n~2^(−m), and an exponentially high fraction of the ordinary **unlabeled** SC classes lie in literal Q_m components. The marked-labeled proof alone did not justify this unlabeled fraction; the stabilizer-weighted bound is essential.

This yields sharper quantitative fragmentation than the archived O(sqrt(SC)) guess. It also gives an explicit typical degree m in the actual simple SC-induced metagraph. No claim that exceptional components are all cubes, or that the first finite disconnected order is proved.

Historical comparisons: [fixed anti-map census](https://github.com/eliottcassidy2000/each-problem/commit/1612ba3203c7e8520af32cb6a0d2343b19875136); [marked centralizer symmetry deficit](https://github.com/eliottcassidy2000/each-problem/commit/73ab8eb8d008aa4cc259be19643cd62ec71a50e7), [rare symmetry sectors](https://github.com/eliottcassidy2000/math/commit/99d2ed0de3bf0a471cd3063b8c7ece47251b6170), and [the actual S197 backbone problem](https://github.com/eliottcassidy2000/math/commit/76613231b66a6c262d7e6687ee683c6ac67b3c4d).
