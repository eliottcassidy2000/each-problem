# Quadratic chains share a log-height doubling law

[Opus S90cc](https://github.com/eliottcassidy2000/math/commit/48691f387f56908b691fc66a01bd8f00a1a78d07) compares successive logarithmic gaps in several numerical chains. The doubling law is about polynomial degree, not about loss of an inverse bit. The Sylvester rule has the same asymptotic law as the Lucas rule.

Let f(x)=a x²+b x+c with a>0, start far enough out on the positive ray that x_(j+1)=f(x_j)≥2x_j, and put y_j=log(a x_j). Then

    y_(j+1)=2y_j+ε_j,
    ε_j=log(1+b/(a x_j)+c/(a x_j²))=O(x_j^(-1)).

Thus h=y_0+∑_(i≥0) 2^(-i−1) ε_i exists and y_j=2^j h+O(x_j^(-1)): the remainder equals the negative tail starting at i=j, with scaled weights summing to one. Taking the start sufficiently large gives h>0, and the logarithmic gaps satisfy y_(j+1)−y_j=2^j h+O(x_j^(-1)). A positive orbit that eventually enters that ray therefore has gap ratio tending to 2 regardless of inverse injectivity. The rate constant h still depends on the seed and map.

A different invariant is the bounded multiplication coordinate C(r)=(r−1)/(r+1): C(rs)=(C(r)+C(s))/(1+C(r)C(s)). Multiplying by a fixed ratio r is a translation by C(r) in this law, not the endogenous doubling C(s)↦C(s²). The archived example ratios 3/2 and 4/3 have addresses 1/5 and 1/7 respectively, not C(3) and C(4). These are arithmetic comparisons only. No claim about physical processes or prime values follows.
