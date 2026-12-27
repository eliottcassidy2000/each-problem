# Exact lexicographic Hamilton composition and strictness criterion

Source [S71o](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d). The archive asks when the tournament lex product can be read multiplicatively. The answer is a run-word algebra, with an exact equality criterion instead of a blanket failure statement.

For outer T on k labeled vertices and nonempty inner tournaments B_i of orders n_i, let Q_r(B) count ordered covers of every vertex by r nonempty disjoint directed simple paths (each path itself ordered). Set Q_1=H(B). An admissible run word w over labels 1..k is one in which consecutive labels differ and follow an outer arc, using each label r_i≥1 times. Then

    H(T[B_1,...,B_k]) = sum_{admissible w, r_i≤n_i} product_i Q_{r_i}(B_i).

Proof: project a Hamilton path to its compressed block word. Its successive visits to label i constitute an ordered cover of B_i. Conversely choose one ordered cover per label and concatenate in the order of w, using the prescribed cross edges. The two constructions are inverse, with no multinomial coefficient. The term of r_i=1 for all i is H(T) product H(B_i).

## Exact equality criterion

Equality with that term holds iff every B_i of order >1 is placed at a singleton strong component of T. Necessity: if inflated label v lies in a nonsingleton SCC S, choose a Hamilton cycle in S (the elementary directed-cycle extension argument from S71e supplies one). Traverse it from v and return to v. For each other label use a full Hamilton path inside its block; for v cut its Hamilton path at any one of n_v−1 internal separations and use the first piece at the beginning and second at the end. This is a new admissible run word with v repeated, not counted by the main term. Prefix and suffix SCCs concatenate arbitrarily. Sufficiency: if only singleton SCC labels are inflated, every outer path can visit each SCC only once because cross-SCC arcs have a strict order. Within a nonsingleton SCC every block is a singleton, hence repeated runs are impossible; inside singleton SCC blocks all vertices must be consecutive. Thus only single-visit words exist.

For each nonsingleton SCC S, the extra paths using exactly one repeated label v∈S are at least c_|S|(S)(n_v−1) times product of all inner H's and all other outer SCC H's. Different labels and Hamilton cycles produce disjoint run words. This is a lower bound; other repeat patterns may contribute considerably more. The equality criterion is all-order, includes singleton spectators, and is stronger than 'outer transitive is the only case' (nontransitive SCCs may remain uninflated).

This lex-run model complements the peer's [strong one-return unit ports](https://app.slack.com/archives/C0CR5PHT4LR/p1798396513725559), where a single cross return gives a parity projection. Here the full run grammar is necessary once two or more visits are possible; no ordinary multiplicative operad identity can suppress them.