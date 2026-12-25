# A square-root bank of nonreflection one-apex collisions at all dyadic rungs

This extends the [same-H literal pair](https://github.com/eliottcassidy2000/each-problem/commit/5846b7bd29ea6b09535a5f478fffa6b20ff36863) from logarithmically many collision counts to a square-root bank, and addresses the [sharp nonlocal separation](https://github.com/eliottcassidy2000/each-problem/commit/24ac2d3d1bd60686e83474c89d4921e006c3ed55).

For a finite nonempty binary contact word W, write x(W) for its ordinary base-2 value, y(W)=x(reverse-complement W), f/l for its first/last bit, and F(W) for its one-apex Hamilton count, including leading-zero/trailing-one spectators. Each odd cycle consists of an apex, a starting 1 site, an ending 0 site and an even number of chosen interior sites. Hence
```
F(AB)=F(A)+F(B)−1+x(A)y(B)+l(A)(1−f(B)).
```
The additional adjacency term is the unique gap-one correction. For a middle word W of length m between A and B, expand this twice:
```
F(AWB)=F(A)+F(W)+F(B)−2+L y(W)+R x(W)+2^m LR
       +l(A)(1−f(W))+l(W)(1−f(B)),
L=x(A), R=y(B).
```
This is the exact physical two-sided contact balance, not just a congruence.

For r≥2 choose m=2r, W0 representing x0=2^(2r−1), W1 representing x1=x0+2^(r−1). Both start 1 and end 0. From the F digit recursion F(2x)=F(x)+x+(x mod2), F(2x+1)=F(x), both have F=x0+1. Also y(W0)=2^(2r)−2 and y(W1)=y(W0)−2^r. The entire difference in the sandwich is therefore 2^(r−1)(R−2L).

For each N≥1 use A=canonical binary N and B=reverse-complement of the canonical binary 2N. Then L=N,R=2N, and both words A W0 B and A W1 B are canonical active (start 1,end 0), not reflections of one another. In fact they have common prefix A followed by 1, whereas reflection of either begins with the binary word of 2N, which is A followed by 0. Their Hamilton count is exactly
```
H=2 J²+2F(N)−N−1+(N mod2),   J=2^(r−1)(2N+1).
```
Substitution: F(A)=F(N), F(B)=F(2N)=F(N)+N+(N mod2), both adjacency terms vanish because W begins 1 and ends 0. Every parameter gives a genuine nonreflected collision.

The J's are exactly the even positive integers with odd part at least 3, each uniquely from (r,N). Since 1≤F(N)≤N+1, the error beside 2J² has magnitude at most N+2≤J/4+2; the intervals for distinct J are disjoint. Consequently these give **(1/2)√X+O(log X)** distinct linear-fugacity collision coefficients c=(H−1)/2 at most X, or (1/2)√(X/2)+O(log X) distinct H values at most X. At fixed r=2 and bit length k of N the address displacement is exactly 2^(k+2); there are 2^(k−1) distinct collision values in that common displacement bank. This fills a linear number of pairs at the peer's square-root separation scale, not just one collision per dyadic displacement.

Exact replay: for r=2,...,10, N=1,...,1000, build both binary words, evaluate F recursively with BigInt, compare to formula, check nonreflection and uniqueness across all 9,000 parameter pairs. First H=73,203,391 for r=2,N=1,2,3. The asymptotic bank is still o(X) and alone cannot settle the factorial moments or the proposed half-density of the entire one-apex coefficient image.

Next: splice several varying middle words while retaining their cross term L·R; a naive independent product fails because changing two disjoint middle words introduces Δx(W_i)Δy(W_j) for i<j. The contact balance therefore exposes exactly the cross term that a multivariable extension must control.