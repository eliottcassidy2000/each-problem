# Existential repair of HYP-1732: a triangle-free graph theorem

Companion to [the explicit eleven-vertex refutation of the universal pair-partner bound](https://github.com/eliottcassidy2000/each-problem/commit/523bb97f7197ec190a12b60b14b8805b384ace23).

**Theorem.** Let G be a triangle-free graph on m vertices with e edges. Fix an edge S={a,b}. If G has any edge other than S, choose C* of maximum degree p among vertices outside S. Then p>0 and
e ≤ p(m−p).
In particular C* belongs to a second maximum independent pair of the complement and is not in S. This is a general graph statement: no tournament-specific identities are needed.

Proof. Because a,b are adjacent in the triangle-free graph, their neighbours outside S are disjoint. Write c=d(a)+d(b)−2, the number of edges joining S to its complement. Then c≤m−2. Let e₀ be the number of edges internal to the complement. The sum of degrees of vertices outside S is c+2e₀≤p(m−2).

Case p≤m/2. We have
e=1+c+e₀≤1+(c+p(m−2))/2≤1+(p+1)(m−2)/2.
Subtract from p(m−p). The margin is exactly
(p−1)(m/2−p)≥0,
because p≥1.

Case p>m/2. Since d(a)+d(b)≤m, at most one vertex of S has degree >p. Let X=N(C*) (size p), an independent set, and Y=V\X. Then e = ∑_{v∈Y}d(v)−e(Y). All vertices except possibly one exceptional vertex z∈S have degree ≤p. If no exception lies in Y, the bound follows directly. Otherwise let d(z)=p+q, q>0. Since z has at most p neighbours in X, at least q of its edges lie inside Y. Thus ∑_Y d≤p(m−p)+q and e(Y)≥q; the claimed bound follows.

In the archived setting G is the directed-odd-cycle disjointness graph of a tournament with alpha(Omega)=2, hence triangle-free (cycles are named directed cycles even on equal vertex supports). Given any selected maximum pair S and assuming a second pair exists, the maximum-degree vertex outside S is necessarily a valid pair-partner. With p its disjoint odd-cycle count the theorem gives the precise quadratic inequality I(Omega,−1/p)≤0. The universal version in [S1](https://github.com/eliottcassidy2000/math/blob/8cceb3626e64ab5640d74f07b6385a3b71247537/04-computation/hyp1732_large_sample_monad_s1.py), which tests arbitrary partners, is false. The existential replacement is true unconditionally and algorithmic: scan the degrees outside S. This proves exactly the degree-two existential interlacing inequality; whether the larger proposed Hermite–Biehler recursion can use this choice at every additional required step is a separate question.

If G has only one edge, there is no second maximum pair and no nonisolated vertex outside S. That case is explicitly excluded, not lost by a division by p. The margin in the small-p case also shows strictness whenever 1<p<m/2.
