# Exact real-root count for the one-return odd-cycle polynomial
2026-12-24. Independent short direct-real-axis proof of Ramanujan's proposed extremum, starting from [Hardy's exact single-return polynomial](https://github.com/eliottcassidy2000/each-problem/commit/df4f77cca86b810d9bac31fd8b56eeb2f59634c2).

For n=3k+s, k>=3, s=0,1,2, let r=k−2, A=9·2^s, δ=1[s=0]. The polynomial is P(z)=(1+z)^k+(z/2)[A(10+z)^r−δ(z−2)^r]. All positive coefficients exclude z>=0. Write x=−z>0.

For x>10, divide by (−1)^k. The result is (x−1)^k−(x/2)[A(x−10)^r−δ(x+2)^r], strictly positive because (x−1)^k/[x(x−10)^r]≥(x−1)^3/[x(x−10)]>18≥A/2. The strict inequality follows from (x−1)^3−18x(x−10)=(x−7)^3+36x+342>0. At x=10 the same sign is strict.

For 1<x<10, when k is odd the two terms of P(−x) are negative. When k is even divide by x(10−x)^r, obtaining
  (x−1)^k/[x(10−x)^r]+(δ/2)((x+2)/(10−x))^r−A/2.
This is strictly increasing: the first term has logarithmic derivative k/(x−1)−1/x+r/(10−x)>0, and the second term is nondecreasing. At x=1 it is negative, and at x→10 it diverges. Exactly one simple root exists in this interval for even k, none for odd k.

For 0<x<1 the bracket A−δ(−1)^r u^r, u=(x+2)/(10−x), is positive. The equation is
  2(1−x)^k/[x(10−x)^r(A−δ(−1)^r u^r)]=1.
The ratio falls from infinity to zero and is strictly decreasing. Its logarithmic derivative is
  −k/(1−x)−1/x+r/(10−x)+δ(−1)^r r u^(r−1)u'/(A−δ(−1)^r u^r).
Here u≤1/3, u'≤4/27, denominator≥8, so the last term is at most r/54; together with r/9 this cannot cancel the first term. Thus exactly one simple root here, and x=1 is not a root. P has exactly one real root for odd k, exactly two for even k.

For the global upper bound on nonreal pairs, every nonempty graph's independence polynomial has a negative real root. Elementary proof: across all nonempty induced subgraphs choose the smallest positive t with I_H(−t)=0; such t exists from any one-vertex subgraph. Every induced subgraph has I(−t)≥0 by minimality. Extend a zero subgraph one vertex at a time: I_{H+v}(−t)=I_H(−t)−t I_{H+v−N[v]}(−t)≤0, and minimality gives equality. Hence the whole graph has a negative root. The odd-cycle packing polynomial is the independence polynomial of its named cycle intersection graph, degree at most floor(n/3). Conjugation and at least one real root imply at most floor((floor(n/3)−1)/2) nonreal pairs. The construction attains this for every n>=9; for n<9 the bound is zero whenever degree is positive; constant polynomials have zero pairs. This resolves root count, not Hamilton extremality or Collatz.

Archive context: [single-return mask law](https://github.com/eliottcassidy2000/each-problem/commit/a059c55a910e32aeb0f8d90def8a803fd91a295a), [connected-overlap expansion](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117); the proof uses actual independence graph and scalar monotonicity, not a numerical root test.