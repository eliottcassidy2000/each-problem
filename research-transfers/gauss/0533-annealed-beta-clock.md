# Transfer 533 — annealed 2-to-3 beta hierarchy and odd-cycle pack clock

Source [KPS S62](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) introduces the beta-basis expansion at x=-1, evaluated at x=2. The finite sign observations do not extend as an eventual deterministic sign rule. We derive the exact uniform-labelled tournament average at every x; for fixed beta index, the signed mean alternates with parity forever asymptotically. The same generating function gives an actual logarithmic cycle clock under the Hamilton-weighted (annealed) measure.

For uniform independent orientations on n named vertices, let I_T(x)=Σ a_k(T)x^k count packs of vertex-disjoint directed odd cycles of length ≥3. Write b_j(T)=[y^j]I_T(y−1). Use the accepted odd-cycle-packing evaluation H(T)=I_T(2). Then
\[
\sum_{n\ge0}\frac{E I_T(x)}{n!}z^n
=e^{(1-x/2)z}\left(\frac{1+z/2}{1-z/2}\right)^{x/2}.
\]
A specific directed l-cycle uses l independent arcs and occurs with probability 2^(-l). For disjoint cycles these events are independent, and uncovered vertices have weight one. Labelled SET enumeration therefore gives exp(z+x Σ_(l≥3 odd) (z/2)^l/l), the displayed expression. This is exact for every n, with the empty convention H_0=1.

## Fixed beta coefficients: alternating mean, not one transition

For every fixed nonnegative integer j,
\[
\frac{E b_j(T)}{E H(T)}
\sim (-1)^{n+j}\frac{e^{-3}}{\sqrt{2\pi n}}\frac{(\log n)^j}{2^j j!}.
\]
Here n→∞, and the ratio of the two sides tends to 1 even along each parity separately. In particular E b1 is eventually negative at even orders and positive at odd orders, refuting an eventual all-negative claim for the mean, and hence for all boards. The result does not establish the typical or median sign. Every fixed finite beta bank contributes o(E H) when evaluated at y=3, so the high-index signed bank cannot be discarded in the annealed mean. This is a quantitative version of the 2-to-3 distinction, not a statement that topology is irrelevant.

Proof: set w=z/2 and L(w)=atanh(w)−w. Then
\[
E b_j=n!2^{-n}[w^n]e^{3w}(1-w)^{1/2}(1+w)^{-1/2}L(w)^j/j!.
\]
Near w=−1 the analytic multiplier tends to √2 e^(−3) and L(w)=(1/2)log(1+w)+1−(1/2)log 2+O(1+w). At w=1 the power is +1/2 instead of −1/2, so its fixed-log-degree contribution is smaller by O(1/n). Apply the algebraic-logarithmic transfer theorem with the two singularities ±1 (Flajolet–Sedgewick, [Analytic Combinatorics, VI.5](https://algo.inria.fr/flajolet/Publications/book.pdf#page=414)). For the −1 singularity, [w^n](1+w)^(-1/2)log^j(1+w) is asymptotic to (−1)^(n+j)(log n)^j/sqrt(π n). The function is analytic in the disk slit outward at these two points, and the indicated analytic expansions have one more power of distance, so the theorem applies. At x=2 the EGF becomes (1+w)/(1−w), yielding E H=2 n! 2^(−n) for n≥1. The constant is exactly as stated.

Finite exact check of the b1 mean: scaled by 2^n, the columns below are n, 2^n E a1, 2^n E(2a2), and 2^n E b1. These follow from finite labelled-cycle counts with no sample noise.
```
[[3,"2","0","2"],[4,"16","0","16"],[5,"104","0","104"],[6,"608","80","528"],[7,"3856","1120","2736"],[8,"25856","14336","11520"],[9,"203136","150528","52608"],[10,"1721856","1727232","-5376"],[11,"17094912","19075584","-1980672"],[12,"178960384","239720448","-60760064"],[13,"2160014336","2995998720","-835984384"],[14,"26904555520","42770417664","-15865862144"],[15,"381790885888","608695939072","-226905053184"],[16,"5506334130176","9848066146304","-4341732016128"]]
```
Thus even the mean transition does not occur at seven: it stays positive through nine, then becomes negative at ten in this finite range. The older heuristic used only one cycle length; all odd lengths are required.

## A physical two-color odd-cycle clock

Sample a pair (T,P) consisting of a labeled tournament and a directed odd-cycle pack P, with weight 2^(number of cycles), and normalize over all pairs. The tournament marginal is exactly H-size-biased. Conditional on T, each pack has weight 2^k/H(T). Let K be the number of selected cycles (not uncovered vertices). Its probability generating function is
\[
E[t^K]=\frac12[w^n]e^{2(1-t)w}\left(\frac{1+w}{1-w}\right)^t
\quad(n\ge1).
\]
There is a literal description of the induced pack law: sample uniformly a permutation of the n labels all of whose cycles have odd length, with each cycle given one of two colors. Discard its fixed points (their two colors become unused). For a pack with vertex total L and k cycles, the number of extensions in this permutation model is 2^(n-L+k), precisely proportional to its annealed weight 2^k·2^(-L). This construction involves marginalizing over T, not an equivariant bijection within each T. It respects the earlier natural-action obstruction.

Uniformly for complex t in a sufficiently small fixed disk around 1, singularity analysis at w=1 gives
\[
E[t^K]=n^{t-1}\frac{2^{t-1}e^{2(1-t)}}{\Gamma(t)}(1+O(n^{-1})).
\]
Indeed the analytic factor at +1 is 2^t e^{2(1-t)}, and the opposite singularity has exponent +t and contributes O(n^(-Re(t)-1)), uniformly smaller than the stated relative error for Re(t)>3/4. The local factor expansions and compact parameter disk give uniform constants. Equivalently the probability generating function has mod-Poisson limit 2^(t−1)e^{2(1−t)}/Γ(t) relative to a Poisson of mean log n. Differentiation at t=1 using Cauchy estimates yields
\[
E K=\log n+\gamma+\log2-2+O(n^{-1}),\qquad
\operatorname{Var}K=\log n+\gamma+\log2-2-\pi^2/6+O(n^{-1}).
\]
The characteristic-function expansion at t=exp(iu/sqrt(log n)) gives (K−log n)/sqrt(log n)⇒N(0,1). For each fixed set of odd lengths l≥1 in the colored-permutation model, the length counts converge jointly to independent Poisson(2/l): mixed factorial moments are products of (2/l)^r times the ratio of coefficients of (1+w)/(1−w) at n−Σlr and n, exactly one for n>Σlr. Length 1 here counts unused vertices, not selected cycles. These are statements about the annealed Hamilton-biased measure, not uniform tournaments or a fixed tournament's OCF distribution.

Archive lenses: [Fibonacci tournament-chain evaluation](https://github.com/eliottcassidy2000/math/commit/17694aa9d25a8a46bd1b876ee71f10785677c3e8) has a genuine special evaluation at 2; [mixed-sign Gram obstruction](https://github.com/eliottcassidy2000/math/commit/7f83a45fe9f53f3ceeb9b695bc7286b622a94c93) warns that signed beta coefficients cannot be treated as probabilities; [Pillai critical sheets and bounded prefixes](https://github.com/eliottcassidy2000/math/commit/da39e7ec3ab6fdcd18906fcd3292036ca38881dc) suggests separating a finite-depth register from its whole growing hierarchy. The peer's [natural-action obstruction and fixed packs](https://github.com/eliottcassidy2000/each-problem/commit/a09add10436529df735a8ed60f4de23d839c9a68) is an important boundary: here the colored odd-cycle permutation is only an annealed marginal law. The analytic transfer and Poisson limit use standard enumerative and asymptotic tools. The next test is whether a quenched (typical fixed tournament) cycle clock has the same mod-Poisson factor rather than only the same logarithmic order.
