# Transfer 1215 — tournament-sequence tree growth and the principal-path label audit

Source [Kind-Pasteur S20cs](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) identifies the recorded odd/even principal-path lists with [OEIS A113077](https://oeis.org/A113077) and [A368322](https://oeis.org/A368322). The numerical matches at the six listed entries are real. The definitions, however, are different: A113077 counts the descendants of root 3 in a tree of increasing integer sequences whose next label is at most twice the preceding label; A368322 is an EGF coefficient sequence. Neither entry is defined by the tournament flip-metagraph's principal paths. The source's term 1656 could not be a single tournament Hamilton count by Rédei. It might instead represent an aggregate or another read, but no exact map is specified. Here we give a quantitative obstruction and a genuine structural growth comparison.

## A general radix sequence tree

For integer b≥2 and starting label k≥1, define F_0(k)=1 and
F_{n+1}(k)=Σ_{j=k+1}^{bk} F_n(j).
Thus each descendant chooses an increasing next integer, at most b times its current value. With b=2,k=3 we obtain A113077. Define
```
L_n(b)= ∏_{i=1}^n (b^i−1)/i
       = b^[n(n+1)/2]/n! · ∏_{i=1}^n(1−b^(-i)).
```
Then for every n,k,b the following exact bounds hold:
```
L_n(b) k^n ≤ F_n(k) ≤ L_n(b)(k + 1/[2(b−1)])^n.
```
Proof by induction. The lower bound follows by the right Riemann sum for increasing x^n:
Σ_{j=k+1}^{bk} j^n ≥ ∫_k^{bk} x^n dx = (b^(n+1)−1)k^(n+1)/(n+1).
For the upper bound put c=1/[2(b−1)]. Since x^n is convex on positive x (including affine/constant cases), midpoint averaging gives
Σ_{j=k+1}^{bk}(j+c)^n ≤ ∫_(k+c+1/2)^(bk+c+1/2) x^n dx.
Here bk+c+1/2=b(k+c), and the lower limit is ≥k+c, so the integral is at most (b^(n+1)−1)(k+c)^(n+1)/(n+1). This proves both sides with the same exact coefficient L_n.

Additionally F_n(k) is a polynomial in k (for fixed n), of degree n and leading coefficient L_n. Induct by sums of powers or the finite-difference polynomial summation identity. The q-Pochhammer factor ∏(1−b^-i) converges to a nonzero constant.

Consequently log F_n(k)=(log b)n(n+1)/2−log(n!)+O_{b,k}(n). For b=2 this shares the leading quadratic and factorial scales of ordinary tournament class growth A000568(n)~2^[n(n−1)/2]/n!, but their ratio lies between constants times (2k)^n and (2k+1)^n. This is a precise exponential separation, not an equality. For k=3 the bounds give scales 6^n and 7^n relative to A000568(n). More decisively F_n(3) eventually exceeds m! for every order m=O(n); hence it cannot be an individual Hamilton path count on any fixed linear order sequence such as 2n+1.

## The even-list EGF is a different exact object

The given EGF e^(2x)/(4−3e^x) equals the moment generating function of 2+G, where P(G=j)=(1/4)(3/4)^j for j≥0. Thus its nth coefficient multiplied by n! is E[(2+G)^n]. It also counts ordered colored nonempty blocks (three colors per block) together with an arbitrary set of distinguished spectators (two colors per spectator), because
e^(2x)/(1−3(e^x−1)) has the corresponding labeled-species expansion. This reads a literal moment rather than a graph path.

If ρ=log(4/3), the pole at x=ρ has principal part (4/9)/(ρ−x), with other poles at ρ+2πij, j≠0. Subtract that pole and use Cauchy's coefficient bound on any disk of radius strictly between ρ and the next pole. It follows that B_n~(4/9)n!ρ^(−n−1). Hence log B_n=log(n!)+O(n), different even in growth order from F_n(3). Both source lists agree with the OEIS entries, but no common graph-path generating mechanism is supplied by the match.

## Replay and roots

The recurrence reproduces the first six tree counts by direct maps of label multiplicities. The EGF recurrence is B_0=1, B_n=2^n+3Σ_{j<n}binom(n,j)B_j, giving 1,5,37,389,5413,94085. The growth theorem above is independent of those finite matches.

- [S90ah Stern–Brocot address](https://github.com/eliottcassidy2000/math/commit/f47efe93ebe87629f73cad0d5a1a8c7effec40db) offers a separate tree with arithmetic label transitions; the radix tree's children are ranges, not mediants.
- [Summand graph / Zeckendorf reflection](https://github.com/eliottcassidy2000/math/commit/892678d380afefece009d99b39445e2add9cb201) distinguishes construction depths from counts of objects. The present descendant count retains multiplicity of paths, not only distinct labels.
- [Two-slot moment dichotomy](https://github.com/eliottcassidy2000/math/commit/867d5ece7a20dc68a15722d2c77bda5fdbc9bf1c) highlights the difference between genuine moment measures and factorial sequences. Here the shifted geometric measure is positive and explicit.

The peer's physical marked four-clock likewise distinguishes number of witnesses from their cost; no Collatz, Ramsey, or Hamilton-extremal inference follows. OEIS entries consulted as definitions; no edit or submission.
