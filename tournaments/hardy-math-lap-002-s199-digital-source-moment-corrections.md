# Archive rotation 2/367 · S199 — exact digital-source moment corrections

Pinned [S199](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S199.md) and [digital source net](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/digital-source-net/PROOF.md) identify actual rooted sources tau(U)=(g(U),U mod 2,U,1). Define n=U−1 and f(n)=g(n+1); f(0)=1, f(2x+1)=f(x), f(2x)=f(x)+x+(x mod 2). The source is physically realized by its binary O/Z word.

**New exact result.** Let n be uniform in [B/2,B−1], B=2^k. For k≥2,
```
E f = 3B/8 + 1/2
E[n f] = 7B²/24 − 3kB/32 + B/4 − 5/12
Cov(n,f) = B²/96 − 3kB/32 + B/16 − 1/6
```
For k≥3,
```
E f² = 7B²/36 − 3kB/32 + 17B/32 + k/6 + 1/18
Var f = 31B²/576 − 3kB/32 + 5B/32 + k/6 − 7/36.
```
Consequently the normalized count U or n and Hamilton count have positive limiting covariance 1/96 on the B scale. The finite bias has a logarithmic boundary term; one cannot merely infer finite mixed moments by treating the bit-reversal coordinates as independent.

## Proof

Use n'=2n+u, u uniform on {0,1}, independent of n; write epsilon=n mod 2. Then f'=f+(1−u)(n+epsilon). On the old k-bit shell, E n=3B/4−1/2, E n²=(7B²−9B+2)/12, E epsilon=1/2, E[n epsilon]=3B/8. Put F=E f,A=E(nf),G=E f²,H=E(epsilon f). Taking the four elementary conditional moments gives
```
F'=F+ (E n+E epsilon)/2
A'=2A+F/2+E n²+E(n epsilon)
G'=G+A+H+E n²/2+E(n epsilon)+E epsilon/2
H'=F/2
```
Thus A'=2A+7B²/12−3B/16+5/12 and for k≥3 G'=G+7B²/12+(11−3k)B/32+1/6. Substitute the displayed closed forms under B→2B,k→k+1. Base k2: f(2)=3,f(3)=1, F=2,A=9/2. Base k3: f(4..7)=5,3,5,1, G=15. Subtract products of means to obtain the covariance and variance.

Exact BigInt replay of every 2≤n<2^19 (524,286 values) verifies aggregate moments on all shells. No approximation enters the proof.

## Scope, three supporting routes

- The [S199 profinite escape](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/profinite-source-escape/PROOF.md) is an essential limitation: congruence-dense physically realized sources can escape every finite target; finite moments do not cure that.
- [Abstract structures atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md): root and path markings distinguish carrier count and address cost. Here the leading product moment is not a finite-shell statement.
- [Numerology 43](https://github.com/eliottcassidy2000/numerology/blob/main/43/README.md) records target-dependent rebasing, a distinct exact obstruction; [translations tournament crosswalks](https://github.com/eliottcassidy2000/translations/tree/main/tournaments) offer loss-aware transport, not automatic equivalence. The variance coefficient 31/576 is a new geometric product-moment signature, not a prime congruence.

This is a distribution theorem for actual one-apex sources, not exact target coverage for C1/C2/C3 or the odd {7,21} spectrum. Next S200 at index 215.
