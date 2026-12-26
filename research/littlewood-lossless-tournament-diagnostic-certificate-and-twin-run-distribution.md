# The exact comparison certificate for a tournament diagnostic

Archive transfer 728/5413, Kind-Pasteur 2026-03-16 S116n ([source](https://github.com/eliottcassidy2000/math/commit/f99d5f5664340b530edb0773a982e350c64d9f1b)). The archive's seven-item decision engine computes genuine local diagnostics from all 21 arcs. Its stronger proposed O(n log n) lossless merge does not extend to arbitrary preference tournaments. Here is an exact replacement, including the distribution of the optimal certificate.

## 1. The precise certificate

An unknown labeled tournament T has M=binom(n,2) independent binary comparisons. A certificate is a subset of actual comparisons whose replies force the same diagnostic on every completion. This is a per-input certificate, not a claim that the optimal certificate can be discovered without reading the input.

Let G(T) have edge uv iff u and v have identical contacts with every third vertex (a homogeneous pair, or true twin pair). Let S(T) have edge u→v iff d⁺(u)=d⁺(v)+1.

**Theorem.** The minimum certificate size for the named unordered directed-triangle supports, together with H(T) and indeed any isomorphism-invariant function of T, is M−ν(G(T)). For the scalar triangle count alone it is M−ν(S(T)), taking the latter graph undirected for matching. In both statements ν is ordinary maximum matching size.

Proof for the named supports: if two omitted arcs share a vertex, then their third edge, even if fixed, admits both cyclic and transitive completions of that triple. So unread arcs form a matching. For one unread arc uv, all the other contacts from u and v to a third vertex w must agree, since otherwise changing uv toggles cyclicity on {u,v,w}. Thus unread arcs belong to G(T). Conversely every subset of a matching of twins may be flipped by disjoint endpoint transpositions. These preserve every named triangle support (a triple containing both endpoints is transitive, and a triple with one endpoint has the same flag as its swapped counterpart), and every isomorphism invariant. This also proves that the full OCF polynomial, if defined invariantly, causes no extra cost.

For scalar count write c3=binom(n,3)−Σ_v binom(d⁺(v),2). In the edge-bit multilinear polynomial, two variables sharing a vertex have a nonzero mixed coefficient (±1), from that vertex's binomial term alone. Thus no constant subcube can omit two incident edges, even if changes to individual triangle flags cancel. For a single flipped u→v, the count change is d⁺(u)−d⁺(v)−1. On a matching, these changes sum independently. This proves the scalar formula. At n=4, mask 4 in lexicographic pairs with bit 1 meaning i→j (labels 0,1,2,3) has scores (1,1,2,2), twin edges {12}, eligible scalar edges {02,12,13}. Scalar certificate cost 4, named cost 5.

## 2. The exact savings from maximal twin runs

Each vertex has at most one incoming and one outgoing twin edge: if two outgoing twin neighbors existed, their mutual arc would be forced oppositely by the two twin conditions; similarly incoming. Along a twin edge the winner's score exceeds the loser's by one, so no directed cycle is possible. Every component is a directed path or singleton. Its vertices form a transitive module: for a vertex outside the path, adjacent twin contacts agree along the whole path; internal contacts follow the path order by the same equalities. Hence its matching number is floor(s/2) for component size s.

Contract all maximal paths into quotient vertices. The quotient is twin-free: if two quotient vertices were twins, their two runs would concatenate into a transitive module, and the last vertex of the earlier run and first of the later run would be twins in T. Conversely expanding every vertex of a twin-free tournament into any nonempty linearly ordered run recovers exactly those runs as the components of G(T). This is a canonical decomposition (unlike an arbitrary seven-slot grouping).

Let T(z)=Σ_{n≥0} 2^{binom(n,2)} z^n/n!, and F(z)=Σ twin-free labeled counts z^n/n!, interpreted formally. Then T(z)=F(z/(1−z)), so F(z)=T(z/(1+z)). The complete savings distribution has marked EGF

    Σ_T z^{|T|}/|T|! · u^{ν(G(T))} = F((z+u z²)/(1−u z²)).

The sum is over labeled tournaments at each order. This follows simply because a size-s ordered run contributes z^s u^{floor(s/2)}. In particular the following counts at order n are indexed by savings 0,1,...,floor(n/2):

- 1: 1
- 2: 0, 2
- 3: 2, 6
- 4: 16, 24, 24
- 5: 344, 440, 240
- 6: 14528, 12240, 5040, 960
- 7: 1172816, 682416, 208320, 33600
- 8: 180364032, 70559104, 15361920, 2042880, 107520
- 9: 52868715904, 13577309568, 2052497664, 209341440, 11612160

For uniform T, a specified twin pair has probability 2^{−(n−2)}. Let X=|E(G)|. Then E X=M 2^{−(n−2)}. If two specified pairs are disjoint, their joint twin probability is 2^{−2(n−2)+1} (the cross 2×2 block is constant); incident pairs have probability 2^{−2(n−2)} (their center must be the middle of an ordered triple and all outer contacts agree). Since 0≤X−ν(G)≤X(X−1), the mean optimal savings is M 2^{−(n−2)}+O(n⁴4^{−n}). Thus nearly every uniform input has no unqueriable-saving pair at all. More precisely P(ν>0) equals the same leading term with the same error by the two-term union bounds.

## 3. What the old merge can and cannot certify

Even a completely transitive input has one run of size n and needs M−floor(n/2) comparisons to certify no directed triangle without a promise of transitivity. A missing nonconsecutive pair can introduce a cycle, while two adjacent missing pairs can introduce a cycle even when each in isolation is harmless. In particular n=14 needs 84, not the old approximately 56-query group-and-merge estimate. This lower bound also holds when the only output is H=1: a transitive tournament has one Hamilton path, and a cyclic triangle's three different Hamilton paths extend to three distinct full paths using the usual insertion lemma while preserving their relative order. The full diagnostic worst-case query complexity is M for every n≥3: odd regular tournaments have no twin pairs, an odd regular tournament plus a source is twin-free at even n≥4. Thus returning a valid Hamilton path via adaptive binary insertion is a different task from counting paths or diagnosing all contradictions. If an ordinal sum of known groups is promised, cross arcs really are determined, and H multiplies; that promise cannot be checked by a generic short merge. Hamilton paths require only consecutive comparisons, not all pairwise comparisons; a normalized H score is not a probability of correctness. Exact local computation is not statistical calibration.

## 4. Replay and archive crosswalk

Exhaustive JS census: all 33,867 tournaments on orders 1..6; minimum matching vs sum of floor(run size/2) agrees in every case. On all 75 labeled boards through order 4, enumerate every subset U of unread pairs and all flips contained in U, verifying constancy of the named triangle bitset and scalar count independently. Total 38,032 matching and subcube checks. The formal generating function agrees with every histogram through order 6 and was evaluated exactly through 9. Reproduction pseudocode:

    for each mask over lexicographic pairs:
        T = oriented adjacency from mask
        G = [(i,j) where all external contacts equal]
        S = [(i,j) where winner score = loser score + 1]
        count[max_matching(G)] += 1
        assert max_matching(G) == sum(floor(component_size/2))
        if n <= 4:
            for each U subset of pairs:
                completions = [mask XOR V for V subset U]
                test all triangle bitsets equal and all scalar counts equal
            assert max size of constant named subcube == max_matching(G)
            assert max size of constant scalar subcube == max_matching(S)


- [Adaptive insertion vs counting](https://github.com/eliottcassidy2000/math/blob/b062eb5d11bf494acc9e6fe36e5362eb964115e1/05-knowledge/results/tournament_cube_routing_and_triangle_flux_20261209.md): the old O(n log n) path construction preserves adjacency only.
- [Clone matching and finite-stock sparsity](https://github.com/eliottcassidy2000/math/blob/b062eb5d11bf494acc9e6fe36e5362eb964115e1/00-navigation/S197.md): maximal matching is the right register in another transitive-clone problem, but the new query savings count is for named triangle diagnostics.
- [Petersen pooled matching budgets](https://github.com/eliottcassidy2000/math/blob/b062eb5d11bf494acc9e6fe36e5362eb964115e1/research/moore-platonic-pooled-one-error-reading-budget.md): one comparison may be omitted independently only on disjoint endpoint pairs; a different reason for an incidence matching constraint.
- [Peer's tight-cut score-fiber law](https://github.com/eliottcassidy2000/each-problem/commit/ddb7055dd3c788d3321386563da538362616dd59): fixing a score vector leaves a forest-polytope dimension; here fixing literal comparison entries leaves a Boolean subcube. The scalar triangle observer sees score changes but named diagnostic sees contacts.

The theorem neither solves Chan–Pak nor claims a practical subquadratic diagnostic engine. A natural next problem is to classify maximal H-only constant subcubes on nontransitive inputs, where neither the quadratic scalar certificate nor the named triangle certificate is automatically sharp.
