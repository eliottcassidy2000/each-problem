# Two-shore unit-port selector: exact logarithmic representation-count asymptotic

2026-12-25. Extends [Hadamard's two-shore construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798223656034399) and [Lagrange's register-weighted height law](https://app.slack.com/archives/C0CR5PHT4LR/p1798223661234479). This is about representation multiplicity, NOT distinct height coverage or Collatz convergence.

Use the all-odd fixed-root stock h(u) with unit end/deletion count, and its positioned return of two shores, having height F(u,v)=uv+h(u)h(v)−1 for positive odd u,v (nontrivial shores strong; discarding singleton shores changes counts only by O(X)). Define R(X)=#{ordered positive odd pairs (u,v): F(u,v)≤X}. Then

    R(X) ~ C X log X, 
    C = (1/4) E[(1+AB)^(-1)]
      = ∫_(1/2)^1 ∫_(1/2)^1 (1+ab)^(-1) da db,

where A,B are independent uniform on [1/2,1]. The integral is approximately 0.161539; unordered pairs have half the leading constant. In particular the average representation multiplicity over the odd target slots grows logarithmically, but this says nothing directly about the maximum multiplicity or how many slots are empty.

Proof. The peer height law follows from the exact binary recurrence h(1)=1, h(u)=h(w)+(u+1)/2−1[e=1] for w=(u+1)/2^e and e=v₂(u+1). Its low-bit expression is h(u)/u=1−½Σ_{k≥1} b_k2^(−k)+O(log u/u), uniformly, where b_k are the bits above the terminal odd bit. For u sampled uniformly among odd integers ≤M, the first finitely many low bits are asymptotically independent of u/M. Thus (u/M,h(u)/u) converges jointly to independent uniform[0,1] and uniform[1/2,1]. In particular h(u) stays positive and a_u=h(u)/u lies in [0,1] (also directly h(u)≤u by induction).

Fix any a∈[0,1]. By this joint law, as M→∞ the number of odd v with v(1+a a_v)≤M is
    (M/2)(f(a)+o(1)),   f(a)=E_B[(1+aB)^(-1)].
There is no boundary mass at equality (conditional on B the first coordinate has a continuous uniform law). The error is uniform over a∈[0,1]: approximate a by a fixed finite grid, use monotonicity of the count in a and uniform continuity of f, then send mesh to zero.

For u≤sqrt(X+1) fixed, the count of eligible v uses M=(X+1)/u and a=a_u. All those M tend uniformly to infinity. Since uv≤X+1 for every eligible pair, at least one shore is ≤sqrt(X+1). Doubling the count with u≤sqrt(X+1) double-counts only O(X) pairs with both small; this lower-order discrepancy is harmless. Therefore
    R(X)=(X+1) Σ_(u odd≤sqrt(X+1)) f(a_u)/u + o(X log X).
The marginal law of a_u implies Σ_(u odd≤Y) f(a_u)=(Y/2) E_A f(A)+o(Y). Partial summation gives the harmonic sum =½ E_A f(A) log Y+o(log Y). Setting Y=sqrt(X+1) proves the claimed constant. For unordered pair counts the diagonal is O(sqrt X), so the factor one half is exact at leading order.

The logical distinction matters: even a divergent mean multiplicity can coexist with a positive proportion of missing heights. A next decisive bound is a second-moment estimate for the numbers of representations of a single fixed odd height, or a direct collision sieve for the binary address pair. A proof of R(X) alone cannot imply any density-one statement.

Archive transfers: [odd-functions OCF](https://github.com/eliottcassidy2000/math/commit/a394a6ae91bb15c032a1ce1556ee11f56df2f0a1), [apex closed-form chain](https://github.com/eliottcassidy2000/math/commit/8db9846f58a19dbe9734abe736fe211d9ed9d7f0), and [Bohr sparse relations](https://github.com/eliottcassidy2000/math/commit/473467eecb07c402f1b7cd5643bc2eb582357e77) motivate a logarithmically weighted register distribution distinct from counting distinct image points.
