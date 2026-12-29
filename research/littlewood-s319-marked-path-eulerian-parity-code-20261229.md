# S319 — the marked-path bijection and exact score-parity slice

Source [S319](https://github.com/eliottcassidy2000/math/commit/ed309d28561b839891f5e07885c30975f9a96bba). Prior [Royle character correction](https://github.com/eliottcassidy2000/each-problem/commit/062820fc4ff6f4752ae2da0db246cbdeead35240) is essential: 'even degree' below always means Eulerian, not Royle-even.

## 1. What the marked tiling does biject

A labeled tournament T with a *marked ordered directed Hamilton path* P=(v_0,...,v_{n−1}) maps to a labeled undirected graph G with that same marked ordered Hamilton path. Include uv as an edge exactly when T points from the earlier to the later vertex in P. Conversely, orient all present graph edges forward along the marked order and all absent pairs backward. All consecutive pairs are present, so P is a directed Hamilton path. These are mutual inverses and commute with all vertex relabelings. Consequently they also biject isomorphism classes of marked ordered pairs. There are exactly 2^m such isomorphism classes, where m=binom(n−1,2): relabeling fixes P pointwise once the ordered mark is fixed. On labels there are n!2^m pairs of either kind. The source's assertion that the numbers of marked HP pairs differ is false for the same ordered convention, but true if the graph count forgets path orientation (then it is half the ordered count for n≥2).

Graph path reversal corresponds to T→T^op and reversing the directed mark. Hence quotienting by this involution gives an exact bijection between converse-merged marked tournament pairs and undirected graph pairs with an unoriented marked Hamilton path. It does **not** forget the mark to produce a bijection between ordinary graphs and tournaments, nor the Royle-even bijection. Likewise 2^(n−1) cosets of a fixed path's coordinate subcube partition graph space by its path-edge presence pattern; they do not each force a different Hamilton path.

## 2. Exact Eulerian slice

Take the complementary free graph Q=K_n−P, whose edges index all m bits. For n≥4, Q is connected: at n=4 it is a path, and appending further vertices gives each new vertex an edge to the earlier set. Write F⊆Q for the backwards (absent) edges. Then degree_G(v)≡(n−1)−degree_F(v) mod 2, so the Eulerian condition is B_Q F=b over F2 with b=(n−1 mod 2)·1 and B_Q the unsigned incidence matrix. Since Q is connected its rank is n−1 (a spanning tree gives rank n−1, and column sums vanish). The syndrome b has even total parity, so solutions form a nonempty affine coset of dimension m−n+1=(n−1)(n−4)/2=binom(n−2,2)−1. At n=5 this is dimension TWO, size four, as the actual archive enumeration found; the stated dimension three is an arithmetic error. At n=3 the complement is disconnected but only K3 qualifies; at n=2 none, at n=1 the empty graph qualifies.

For odd n the coset is a linear cycle code; for even n it is an affine translate. In either case difference code equals the cycle space of Q. For n≥5 it has minimum nonzero Hamming weight exactly 3 (0,2,4 form a triangle); thus despite being isomorphic to a binary vector space, the slice is NOT a coordinate subcube, nor an induced Hamming hypercube. The single edge-flip graph is edgeless, while cycle toggles connect all words. This distinguishes the binary metric from the abstract vector-space rank.

## 3. Marked alternating score path identity

In a directed Hamilton order P, the natural forward orientation has outdegree n−1−i at v_i. Each backward incident edge toggles its outdegree parity. Hence d_T^+(v_i)≡n−1−i+degree_F(v_i) mod2. The Eulerian condition on G is therefore exactly
 d_T^+(v_i)≡i mod 2.
Let H_alt(T) count directed Hamilton paths with score parity alternating even,odd,even,... starting even. The number of Eulerian chart tilings belonging to the ordinary isomorphism class [T] is H_alt(T)/|Aut(T)|, since automorphisms act freely on ordered paths. Summing this identity over tournament classes gives 2^(m−n+1) for n≥4. This is an exact marked slice of Hamilton counts, not an assumption that all H classes have Eulerian representatives.

A necessary condition is that precisely ceil(n/2) vertices have even outdegree. It is not sufficient: at every even n≥4 the transitive tournament has that profile but its unique directed Hamilton path starts odd. At odd n=5 take all descending pairs on {0,...,4} except flip 0→3. The scores are (1,1,2,2,4). Source 4 must start. From 4 the next odd vertex is 0 or 1. Choosing 1 forces the next outgoing vertex to be 0 (odd), impossible. Choosing 0 forces 3 and then 1; the remaining vertex 2 is not an outneighbor of 1. Thus no such path. Prepending two new transitive sources gives the same obstruction at each larger odd n while preserving balanced parity: the old scores are unchanged, the two new initial scores are n+1 (even) and n (odd), and any directed Hamilton path begins with those sources.

Exact labeled small census (mask uses ascending unordered pairs; bit 1 points up) of balanced parity tournaments and those with H_alt=0:
- n=3: 6 balanced, 0 zero; maximum 1.
- n=4: 48 balanced, 24 zero; maximum 1.
- n=5: 640 balanced, 280 zero; maximum 2.
- n=6: 20480 balanced, 12080 zero; maximum 6.
This is a finite replay, not an asymptotic zero-density claim.

## 4. Exact first moments and score conditioning

For a uniform independent-edge tournament, conditioning on a fixed directed path leaves the Q bits independent uniform. The score parity vector is then uniform on the affine hyperplane of total parity binom(n,2) mod2, because B_Q has rank n−1. Every alternating parity assignment to that marked order has the correct total parity (floor(n/2)≡binom(n,2) mod2). For n≥4,
 E H_alt = n! · 2^{−(n−1)} · 2^{−(n−1)}.
Given a *specific* parity vector with ceil(n/2) even sites, every respecting path order has conditional probability 2^{−(n−1)} of being directed, by Bayes and uniformity of the parity vector conditional on its path. The number of respecting orders is ceil(n/2)! floor(n/2)!, so the conditional mean is their product times 2^{−(n−1)}. The full parity vector is uniform on its hyperplane as well (K_n connected). Thus the balancing event is exactly binom(n,floor(n/2))/2^{n−1}, and the conditional mean formula also holds on the unlabeled event of balanced parity in the *labeled sampling* model. It does not establish concentration around that mean, nor ordinary-class weighting without a new argument.

## 5. Exact MacWilliams-type marked enumerator and extremal shells

Write W_n(z)=sum_{F:B_QF=b} z^{|F|}. Fourier expansion of the incidence constraint, pairing complementary cuts, gives
 W_n(z)=2^{−(n−1)} sum_{S⊆[n]:v_0∉S} (−1)^{b·1_S}(1+z)^{m−c_Q(S)}(1−z)^{c_Q(S)},
where c_Q(S)=|S|(n−|S|)−r(S), and r(S) counts path steps crossing S. Proof: one sign summation for each vertex constraint; each edge contributes (1+z) if its endpoints carry the same sign and (1−z) otherwise. The sum can be grouped by |S| and r(S) via a two-state binary word transfer (last bit 0/1): append bit a, increment size by a and transitions by the indicator that a differs from the last bit. Start v_0 outside; keep the signed factor determined by size. O(n³) integer state updates suffice for the grouped coefficients before evaluating the polynomial.

For odd n the minimum absent count is zero (the complete graph is Eulerian). For even n≥4 the minimum absent count is n/2, since every vertex needs odd absent degree and a perfect matching avoiding consecutive path edges exists (match i to i+n/2). Exactly
 sum_{j=0}^{n/2} (−1)^j binom(n−j,j)(n−2j−1)!!
words attain the even minimum: inclusion-exclusion on forbidden path edges, where j disjoint forbidden edges have binom(n−j,j) choices and the residual complete graph has (n−2j−1)!! perfect matchings, with (−1)!!=1. For all n≥3 the maximum absent count is m−1, attained uniquely: an Eulerian graph containing P must have at least n edges (every vertex positive even degree), and with exactly n edges the path endpoints must be joined. This is precisely the Hamilton cycle formed from P by adding its closing edge.

Connections: [marked Fourier correspondence](https://github.com/eliottcassidy2000/each-problem/commit/062820fc4ff6f4752ae2da0db246cbdeead35240), [actual darkness and adjacent twins](https://github.com/eliottcassidy2000/each-problem/commit/24a8f452b2ca2926c860bb7628a398c00749f565), [exact pinned Walsh degree](https://github.com/eliottcassidy2000/each-problem/commit/2654c3bf4315f3df3628ccc4875c2c4c84dc0e1). The physical path mark, score parity and graph sign character are three distinct registers.

Independent review: PASS on equivariance, code dimension, alternating count, balanced obstructions and mean identities. Cut enumerator and extremal shells follow directly from incidence characters and degree constraints.