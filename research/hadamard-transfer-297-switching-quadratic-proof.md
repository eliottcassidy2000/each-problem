# Transfer 297 — exact switching resolvent and proof of the mod-4 quadratic conjecture
Historical [kind-pasteur S9](https://github.com/eliottcassidy2000/math/commit/d6c0052a624d76ee9c062e2238eeccd10eb6bb84) flagged broken DRT mod-4 arithmetic. The later [November 11 character-of-two audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/character_of_two_records_20261111/README.md) proved the DRT congruence with converse symmetry, left general DRT open, refuted switching-class constancy in generic order 24, and reported the empirical HYP-9667 quadratic law. We prove that quadratic law for **every** tournament switching class. This is not a proof of the unrestricted DRT congruence.
For context the correct 3-cycle count of a regular odd n-tournament is binom(n,3)−n binom((n−1)/2,2)=n(n²−1)/24, since a transitive triple has a unique source. Its parity at n≡3,7 mod8 does match the historic prediction, but all odd cycle lengths, not just triples, enter H mod4.
## Squarefree switching identity (exact over Z)
Use [signed reciprocity](https://github.com/eliottcassidy2000/each-problem/commit/05b46f80fc6eac458c8e3c825cdbd29763c6b2a4). In R=Z[x_1,...,x_n]/(x_i²), let X=diag(x_i), M=(I−XA)^−1X, F=1+1^TM1. Denote
```
a=1^TM1=F−1; b=1^TMu; c=u^TM1; d=u^TMu,
```
where u is the 0/1 column indicating the switching subset. All four polynomials have zero constant term. With diagonal signs S=I−2diag(u), the switched adjacency A' satisfies
```
S A' S = A−1u^T−u1^T+2uu^T.
```
This holds entrywise, including unchanged diagonal. Since S commutes with X, the determinant ratio at X is a rank-two update:
```
g(X)=det(I−XA')/det(I−XA)
    =det[[1+c,d],[a−2c,1+b−2d]]
    =1+b+c+bc−(2+a)d.
```
Write h=g−1. In the squarefree ring all displayed denominators are units of constant term one. From the earlier inverse relation M(−X)=−M^T+M^T1 1^TM^T/F one gets a(−X)=−a/F, b(−X)=−c/F, c(−X)=−b/F, d(−X)=−d+bc/F. Substitution gives
```
g(−X)=1−h/F.
```
From the exact path determinant identity F(X)=Π(1+x_i) det(I+XA)/det(I−XA) (transpose doesn't change the marked determinant), the switched path series satisfies
```
F'(X)=F g(−X)/g(X)=(F−h)/(1+h), equivalently F'+1=(F+1)/(1+h).
```
This is an all-degree, marked identity for integral weighted tournaments, not numerical floating point.
## Modulo four the entire inverse tail disappears
In characteristic 2, M(−X)=M, hence from signed reciprocity M+M^T=M^T1 1^TM^T/F. Contracting yields b+c=a c/F (equivalently a b/F, since b+c multiplied by a is zero; the first form alone suffices). Thus b=c/F, and bc=c²/F=0 because every zero-constant element of the characteristic-two squarefree ring has square zero. Reducing h modulo two therefore gives
```
h = a(c/F+d) (mod 2).
```
Choose an integral lift v of c/F+d with zero constant. Then h=a v+2w. In the integral squarefree ring a² and v² are both divisible by 2: equal monomial squares vanish and distinct products pair. Consequently h²≡a²v²≡0 (mod4). The exact switched path series therefore has the very short reduction
```
F'−F ≡ −(F+1)h (mod 4).
```
The right side is a quadratic polynomial in the named switching bits u (b,c linear, d quadratic, bc quadratic). The identity holds simultaneously for every induced subset coefficient, not just the full Hamilton count.
By oddness of every nonempty induced Hamilton count, the coefficient of x_V in F'−F is even. Evaluating the multilinear degree≤2 polynomial on 0, singleton and pair bits shows its coefficients after Boolean reduction u_i²=u_i are individually even modulo four. Hence
```
q(u)=(H(T^u)−H(T))/2 mod 2
```
is a quadratic Boolean function, with q(0)=0. Same statement for each induced-subset bit. Switching a subset or its complement gives the same tournament, so fix one vertex bit zero; q is defined on n−1 free bits.
## Exact finite test and distribution
The full switching class is constant mod4 iff its root-fixed singleton and pair switch samples match H(T) mod4, at most (n−1)n/2 nontrivial samples; no 2^(n−1) search needed. More generally reconstruct q from the singleton values and pair second differences. The polar form B(u,v)=q(u+v)+q(u)+q(v) is alternating and has even rank 2r. For d=n−1 free bits: if q is nonzero on the radical, translation by that radical vector gives equal counts 2^(d−1) of each residue. Otherwise q factors through the nondegenerate 2r-dimensional quotient. Pairing in a symplectic basis gives quadratic character sum ±2^r there (each two-variable pair sums to ±2); lifting yields an imbalance ±2^(d−r). Thus the two residue counts are (2^d±2^(d−r))/2. This counts switch *masks* with one bit fixed, which correspond bijectively to labeled switched boards for a complete tournament. The residue of the original board identifies which count belongs to which mod4 value.
Replay: for every labeled tournament at n=2..5, and 80 deterministic sampled bases each at n=6,7,8, compute H modulo4 by independent subset DP on every root-fixed switch mask, apply Boolean Möbius inversion. 1,338 bases, 34,852 mask checks; every polynomial degree≤2. 1,271 nonconstant examples had degree exactly2 in this finite bank; no general claim excluding linear cases is made.
## Connections
- [2,3,5,7 tetrahedral arithmetic](https://github.com/eliottcassidy2000/math/commit/7af8655ee65be0035c774bc2f5e8e58261342f05): four comparison states are a numerical echo; the exact algebraic cutoff here is modulo 4, where two disjoint monomial pairings cost 2².
- [Concrete Mreach compactness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1261-from-monad-explorer-2026-06-21-codex-s83-concrete-mreach-com.md): separate the exact finite criterion from unsolved global claims. The switching quadratic closes; general DRT residue does not follow automatically.
- [D=10 binder window](https://github.com/eliottcassidy2000/math/commit/9c06423dbac4c6839d60d6a5776fc02e9a50af0d): a new algebraic threshold invalidates extrapolation from small rungs; the mod4 cutoff proved here does not carry directly to mod8.
- [Euclid convergent coefficient ledger](https://github.com/eliottcassidy2000/each-problem/commit/a7f744fcf160ae319e795ae1c1e37ca19ae8f5a9): here the rank-two correction's entire inverse tail vanishes modulo four, unlike an analytic asymptotic truncation.
- [Gauss marked cover divisor](https://github.com/eliottcassidy2000/each-problem/commit/dfb113491f413dbc3801835005a3474eca4ddebb): a named cut affects only controlled contacts; here two rank-one directions capture every change under switching, but do not identify every physical extremizer.
Next: derive the polar form directly from named pair cards, determine its rank in skew-Hadamard switching classes, and find whether the non-converse DRT residue follows from a more specific comparison. No unrestricted DRT or Hamilton extremum proof claimed.
