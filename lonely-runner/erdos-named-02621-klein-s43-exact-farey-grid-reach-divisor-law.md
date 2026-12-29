# S43: exact Farey-grid reach and a Dirichlet divisor multiplicity law

Source [Klein S43 / HYP-3743](https://github.com/eliottcassidy2000/math/commit/45b7ca3235c4320fa321153560e68db7e218ee95). Its rational rectangle count F(m,r)=#{reduced positive d/j: j≤m,d≤r} is valid, but reduction modulo a prime can collide among distinct rational fractions, so the proposed exact largest-prime reach 2F+1 is false. The true answer is an elementary product; more remarkably the *number of optimal named witnesses*, rather than the reach, contains a genuine divisor sum.

## 1. Exact grid maximum
For any integers m≥1, D≥2 define
    g_m(D)=max_(a mod D) min_(1≤j≤m) min(ja mod D, D−ja mod D).
Then
    g_m(D)=floor(D/(m+1)).
Proof: consider the m+1 named residues 0,a,...,ma on the circle of D sites. If any two coincide their index difference produces a zero clearance. Otherwise summing the m+1 consecutive cyclic gaps gives a gap ≤floor(D/(m+1)); its endpoints' index difference is a legal speed of the core. This holds for every a. Conversely take a=floor(D/(m+1))=c; if c=0 the upper bound suffices, and otherwise all j a lie between c and D−c, attaining the bound. For prime D and m<D the maximizing a is a unit, so the same answer holds over unit rotations. Composite moduli with a *unit-only* restriction can differ; the all-rotation answer is as above.

Therefore radius-r coverage of the dense core at **all rotations** holds exactly for D<(m+1)(r+1), including composite D. At primes the same cutoff holds with the unit-only restriction. In particular the largest prime reach is the largest prime strictly below (m+1)(r+1) (provided the witness convention admits p=2, where the same formula holds). It is symmetric in m,r without needing a collision approximation.

Counterexample to the archived reach: m=r=5 gives F=19, so 2F+1=39 (largest prime 37); but mod 37 the rotation a=6 produces residues 6,12,18,24,30, all circular distances ≥6. Radius 5 fails. True largest prime reach is 31.

The ordinary Farey coprimality density 6/π² counts *rational* fractions and yields a necessary cardinality bound, not equality after modular reduction. In fact for both m,r→∞ the actual reach is asymptotic to mr by the prime number theorem, not 2mr/ζ(2). One cannot transfer a dense-core counting argument to arbitrary speed sets. The consequence here is a complete finite-grid classification for the **consecutive** core, not a new general LRC lower bound.

## 2. Exact multiplicity of maximizing rotations
Put b=m+1, D=bc+s with 0≤s<b and c≥1. Let K_b(D) be the number of a∈{0,...,D−1} attaining g_m(D)=c. Then for c>s,
    K_b(D)=φ(b)                             if s=0,
    K_b(D)=2 Σ_(d|s, gcd(d,b)=1) 1          if 0<s<b.
In particular for a prime D>b with c>s, gcd(s,b)=1, so K_b(D)=2τ(s), where τ is the ordinary number of divisors. At s=1 this yields exactly two marked optimal rotations; the count can jump when s has more divisors even though the maximum itself changes only via the quotient c. These are actual labeled grid phases, not tournament isomorphism classes.

Proof: on any adjacent Farey-m interval A/q<C/r, q,r≤m, q+r≥b, Cq−Ar=1, the core's clearance is min(qt−A,C−rt) by the same unimodular tent proof as the [dense-core aperture theorem](https://github.com/eliottcassidy2000/each-problem/commit/6a334aa8674f5fd7746a679fb783f18653d3b929). A maximizing grid time a/D has positive clearance, hence lies in exactly one open interval. Put X=qa−AD and Y=CD−ra, so rX+qY=D. Clearance≥c/D iff X,Y≥c. Conversely every integral pair with these inequalities and rX+qY=D gives a=CX+AY, and t=a/D is in that open Farey interval. Thus there is an **exact general count**, even when c≤s:
    K_b(D)=Σ_(q,r≤m, gcd(q,r)=1, q+r≥b)
              #{u,v≥0 integer: r u+q v = D−c(q+r)}.
Every ordered denominator pair occurs once in the Farey sequence; determinant1 gives unique endpoints. If c>s, q+r>b is impossible since c(q+r)>D. Only q+r=b remains, with r u+q v=s. If s=0, there is one solution per ordered pair, giving φ(b). If 0<s<b, u,v cannot both be positive since q+r=b>s. One is zero and the other corresponds exactly to a divisor of s equal to q or r with gcd(d,b)=1. Each eligible divisor occurs once in each role, giving the formula. This retains the actual marked locations; it does not count by a heuristic independence model.

## 3. A literal Dirichlet divisor bridge and a fixed-prefix chamber bank

For each c≥b, summing the optimal-witness count across the b moduli D=bc,...,bc+b−1 gives the exact block tariff
    φ(b)+2 Σ_(1≤d<b, gcd(d,b)=1) floor((b−1)/d).
It is independent of c. For prime b this is b−1+2 Dsum(b−1), where Dsum(X)=Σ_(n≤X)τ(n), the classical Dirichlet divisor summatory function. By the elementary hyperbola estimate it equals 2(b−1)log(b−1)+(4γ−1)(b−1)+O(√b), with the actual finer error exactly twice the Dirichlet divisor discrepancy at b−1. For any b the corresponding arithmetic is a Möbius-filtered divisor sum:
    φ(b)+2 Σ_(e|b) μ(e) Dsum(floor((b−1)/e)).
This is a structural connection to the user's Gauss-circle/Dirichlet-discrepancy agenda: witness **multiplicity** carries the divisor error while the optimal **height** has just the floor quotient. It is not a proof of the Hardy or Dirichlet divisor conjecture. No claim about the irrationality of a fitted constant.

For example b=14, any c≥14 gives K(14c)=6 and at remainders s=1,3,5,9,11,13, the counts 2,4,4,6,4,4. For m=5,r=5 the reach discrepancy above demonstrates why the older coprimality count alone cannot choose a modulus.

## Reproducible exact replay
For b=2..26, D=2..500, enumerate all a=0..D−1 and all speeds j=1..b−1 using circular integer residues; record g and number attaining it. There were 12,475 grid checks (zero max errors) and 9,305 checks in c>s,c>0 (zero multiplicity errors), including composite D. Proof independent of replay. A complete run can be reproduced by the following simple pseudocode:
```
for b=2..26, D=2..500:
    g[a]=min(min((a*j)%D,D-(a*j)%D) for j=1..b-1)
    assert max(g)==D//b
    c,s=divmod(D,b)
    if c>s and c>0:
        expected = phi(b) if s==0 else 2*sum(1 for d in divisors(s) if gcd(d,b)==1)
        assert count(a:g[a]==c)==expected
```

## Archive / peer links
- [S43's Farey-grid reach and ζ(2) heartbeat](https://github.com/eliottcassidy2000/math/commit/45b7ca3235c4320fa321153560e68db7e218ee95) supplies the false modular-cardinality inference as a precise target. We separate the rational count from the exact quotient and multiplicity.
- [THM-4059 Stern–Brocot depth packet and divisor-star convolution](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-4059-stern-brocot-depth-packet-character-and-divisor-star-convolution.md) retains divisor convolution as a literal packet count. Our grid optimum similarly has a Möbius-filtered divisor-star read of the marked witness bank.
- [Mac-mini S57's constant-residue lowness test](https://github.com/eliottcassidy2000/math/commit/b1b20f14bba13f3d3f6e4960e083eb8a5fc22429) shows a residue observer must keep the actual binding times; the quotient height by itself forgets τ(s).
- [Riemann's pointed AP clock](https://github.com/eliottcassidy2000/each-problem/commit/705b03c8f5a4cdbd9d822adaa519a30e156610ce) reads named Farey chambers via physical comparisons; our result enumerates the top grid times within those chambers. It offers a marked multiplicity counterpart to the peer's disk-radius covariance/divisor discussion, without identifying the two geometric errors.
