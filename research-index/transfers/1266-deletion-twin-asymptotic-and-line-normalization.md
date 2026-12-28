# S225 transfer: the rare cause of deletion-deck collisions

Source [Opus S225](https://github.com/eliottcassidy2000/math/commit/d7af155743367f76f018409d929136c85d5c799e). The archived code counts directed flips from one representative of each ordinary isomorphism class, then merges converse pairs; its printed total instead uses all labeled tournaments. Those are different measures. The archived parent bank unions ordinary classes from both converse shores, which is why it can have 2n parents. A genuinely merged parent bank has at most n. Its docstring says highest-score deletion, but the actual loop deletes every vertex.

## 1. The correct line measures

Let G=S_n times the two-element converse action; O_A is the orbit of a labeled board representing merged class A, and d_AB is the number of named arc flips from one representative of A to B. Then

    |O_A| d_AB = |O_B| d_BA.

This is just reversal of the labeled arc flip; |O_A|=2n!/|Stab_G(A)|. The archived weight for distinct A,B is c_A d_AB+c_B d_BA, with c_A=1 on SC classes and 2 otherwise. Summing archived weights (including self-lines once) gives binom(n,2) times the number of *ordinary* classes, not 2^binom(n,2) times that binomial. At n=8 this is 192640, exactly 188904+3736. The normalized line/edge ratio divides by twice the number of distinct edges, so its predicted limit 2 corresponds to raw weight 4, not 2. Using [typical SC balls](https://github.com/eliottcassidy2000/each-problem/commit/5368c69b0f2ab4b5ffb8ee1c7e4e9221be1f70af), almost all black edges (even orders) have two named arc flips from their SC shore and one from each of the two ordinary NS classes on the other shore, hence archived weight 4. The exceptional SC class fraction is exponentially small, so their incident edges, even multiplied by the maximum weight 4m, do not change the limit. No global black connectivity premise is needed.

## 2. Typical merged deletion decks and sharp first loss

Let D(T) be the number of distinct merged classes among the n one-vertex deletions. For a uniform labeled tournament, as n tends to infinity,

    P(D(T)<n) ~ binom(n,2) 2^(-(n−2)),
    E[n−D(T)] ~ binom(n,2) 2^(-(n−2)).

The same equivalents hold for a uniformly chosen merged isomorphism class. With conditional probability 1−o(1) given a collision, exactly one pair of vertices has identical orientations to every other vertex, so the two deletions of that twin pair coincide and there is no other deletion collision. The arc between the twins is arbitrary. They need not be interchangeable by an ordinary automorphism (indeed the direct transposition reverses their mutual arc).

Proof. Fix a candidate isomorphism or anti-isomorphism between T-u and T-v, u!=v. Extend it to a signed permutation g of all n sites by mapping u to v. The equality says that the arc variables on e and g(e) agree with prescribed signs for every unordered pair e not incident to u.

For the ordinary transposition (uv), these conditions are exactly equality of the independent two contacts at each of n−2 exterior vertices. Thus a named twin pair occurs with probability 2^(-(n−2)). Any two different twin events have joint probability at most 2^(-2n+8), using the independent outside contacts: shared pair endpoints impose two equalities per outsider, and disjoint pairs impose two as well. Bonferroni and a union bound imply that exactly one twin event contributes the displayed main term.

For any other ordinary permutation with k≥3 moved sites, let c be the number of nontrivial cycles in its moved support. On the k edges from an exterior fixed vertex x into that support, the equality conditions require constant orientations around each permutation cycle. Deleting the single comparison at (x,u) leaves the same rank k−c, since a cycle with one equality removed is a spanning path. Hence the probability is at most 2^(-(k−c)(n−k)) ≤ 2^(-ceil(k/2)(n−k)). Sum over at most n^k permutations and n possible marked vertices u. For k=3,4 this is O(n^5 2^(-2n+8)); for 5≤k≤n/2 summing gives o(n^(-A)2^-n) for every fixed A (split bounded k and k growing). For k>n/2, at least k(n−k)+binom(k,2)−k/2 unordered pair positions move; discard at most n−1 comparisons incident to u. The remaining signed-equality graph has maximum incidence degree two, hence rank at least half its edge count (ignore duplicated equalities and take a spanning forest per orbit). This is Ω(n²), dominating n!.

For a signed anti-isomorphism there can be at most one fixed vertex outside u: two fixed vertices would have an arc equal to its reverse. In fact u is moved, so k≥n−1; the same large-support rank estimate suffices. Thus the probability of any collision not supplied by an ordinary transposition is exponentially smaller than the main term, even after multiplying by n. The same holds for two or more twin events. On the remaining event exactly one pair of parent classes coincides and D=n−1. This establishes both equivalents.

For uniform merged classes, use the orbit-weighted labeled distribution: weighting by |Stab_G(T)| exactly gives a uniform class. The expected excess stabilizer size is negligible compared with the twin main term: summing ordinary automorphism constraints over k≥3 gives the same fixed-exterior rank lower bound without deletion; nonidentity k=2 cannot be an automorphism; anti-automorphisms require at most one fixed site, and their rank bound is quadratic. Even multiplying by n the total is o(binom(n,2)2^(-(n−2))). This transfers both probability and mean statements without assuming all classes have equal orbit size.

Therefore the average number of merged children per merged (n−1)-site parent is asymptotic to 2^(n−1): total incidence is V_n E[D], and V_n~2^binom(n,2)/(2n!) by the same stabilizer argument. This describes the average, not a pointwise claim about every parent.

## 3. Exact small-board replay

Enumerate all labeled orientation masks for n≤6, assigning orbit IDs under every relabeling and converse; delete each vertex and look up the previous-order merged ID. Distinct parent count histogram, followed by total incidence:

    n=3: {1:2}, 2
    n=4: {1:1,2:2}, 5
    n=5: {1:2,2:6,3:2}, 20
    n=6: {1:4,2:3,3:13,4:5,5:8,6:1}, 115

The archive's mixed ordinary-parent counts at n=5,6 are 26,149; these are different banks. At n=6 there is exactly one merged class with all six merged deletion classes distinct. The asymptotic proof does not assume rare twins already dominate at these sizes: eight of eleven unique-twin merged boards at order six also have other parent coincidences.

## Archive lenses

- [Metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) keeps actual flip positions distinct from the merged transition.
- [Hypergraph hidden-cycle lift](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) warns that projection can hide different named directions.
- [Transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) distinguish converse matching from ordinary equality.
- The peer's [deletion-component register](https://github.com/eliottcassidy2000/each-problem/commit/a96005ede7a7b06cfda457b17715adc190e6db4b) keeps deletion budget distinct from named multiplicity; this argument isolates the exact typical first multiplicity in a different observer, the class deck.

Next: extend the rare-deck collision analysis to two simultaneous deletions, where more than one comparison per permutation orbit can disappear. No tournament reconstruction, Hamilton extremum or Chan–Pak coverage theorem follows.
