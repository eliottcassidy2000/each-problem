# The fixed-max-pair interlacing lemma holds for every triangle-free co-conflict graph

Chronological transfer 1508, Opus May21 S1 [archived theorem and open HYP-1732](https://github.com/eliottcassidy2000/math/commit/2d5275d02c30f4b0935fcd74b8debab4a01490c2). Its literal degree-two Lemma B has an unconditional existence proof even for arbitrary conflict graphs of independence number two; no tournament-specific census required.

## The strengthened graph theorem

Let H be a triangle-free simple graph with m vertices and e≥2 edges. Fix ANY edge uv. There exists a vertex x outside {u,v} with p=deg(x)>0 and
```
e ≤ p(m−p).
```
Indeed choose x of maximum degree among vertices outside the fixed edge; e≥2 ensures p>0. Let Δ be the unrestricted maximum degree.

Case p≤m/2. The neighborhoods of adjacent u,v are disjoint in a triangle-free graph, hence deg(u)+deg(v)≤m. Summing degrees over the other m−2 vertices gives
```
2e ≤ p(m−2)+m ≤ 2p(m−p),
```
the second inequality being exactly (p−1)(m−2p)≥0.

Case p≥m/2. For a vertex of maximum degree Δ, its Δ neighbors form an independent set. Every edge has an endpoint outside this neighborhood, and there are m−Δ such vertices of degree at most Δ, giving e≤Δ(m−Δ). Since Δ≥p≥m/2 the function z(m−z) is decreasing in this range, so e≤p(m−p). This covers all possibilities and the fixed edge never had to be changed.

## Literal interlacing consequence

Take any conflict graph G with α(G)=2, e=α₂≥2, and a fixed maximum independent pair S={u,v}. Its complement H is triangle-free, and uv is an edge of H. The chosen x outside S has p>0 disjoint partners. For the deletion-contraction identity I_G=A+tB,
```
A=1+(m−1)t+(e−p)t²,   B=1+pt,
A(−1/p)=I_G(−1/p)=(p²−mp+e)/p²≤0.
```
Here e−p≥1 because the fixed edge uv avoids x. Thus A has two real roots straddling −1/p; B has its root between them. This proves exactly the archived pair-partner interlacing lemma with a valid choice of the partner x, not for every partner. In fact A and I_G are real-rooted directly by Mantel (applied to the complements H−x and H), so Hermite–Biehler is unnecessary for the degree-two result itself. Since every induced subgraph keeps clique number≤2, there is no circular induction over graphs that may not be full tournament conflict graphs.

The universal version “every x with at least one disjoint partner works” is false for arbitrary graphs: let H be K_{3,3} disjoint union one edge. Then m=8,e=10, and the endpoints of the isolated edge have p=1, p(m−p)=7<10. This is an abstract co-conflict obstruction, not a tournament realization. The fixed-pair existence theorem avoids it by selecting a maximum outside degree.

## The archived higher-degree Lemma A is automatic too

For any graph G of independence number d and two DISTINCT maximum independent sets S,S', choose x∈S'\S. Then S survives deleting x, so deg A=d; S'\{x} survives deleting N[x], so deg B≥d−1, and adding x to any independent set of G−N[x] gives the reverse inequality. Therefore deg B=d−1. No S-leaf condition needed. This part holds in all degrees for arbitrary graphs. The interlacing inequality itself does NOT follow beyond degree two: the [strong cyclic-three-shore ULC violation](https://github.com/eliottcassidy2000/each-problem/commit/f2883113cab6e83737c0201f21803a32711536f3) prevents a general real-rootedness proof for tournament odd-cycle conflicts.

Three comparative lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) keeps the fixed edge while selecting an outside vertex; [maximum-degree coordinate nonuniformity](https://github.com/eliottcassidy2000/math/commit/d836318990df36ed74472b4c23f000e482d8a700) separates a maximum observer from arbitrary samples; [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) distinguishes an existence certificate from the false universal property. The peer's [small clique conflict classification](https://github.com/eliottcassidy2000/each-problem/commit/fb61010fdd5b69da5df3f31335a0f4431eb8c006) concerns a complementary restriction, not a substitute for the triangle-free complement proof.

This closes the archived fixed-pair degree-two Lemma B existence problem and all-degree Lemma A. It does not establish unrestricted TRRT; that conjecture has actual strong counterexamples.
