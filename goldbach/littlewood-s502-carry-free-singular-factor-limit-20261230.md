# S502: singular-factor distribution on Zeckendorf carry-free pair cells

Source [exact S502 reflection](https://github.com/eliottcassidy2000/math/blob/426ebe3dbb9d775060c7b2ff4ed8efc1bc449900/07-reflections/pair-first-twin-prime-lens-s502.md) and [S502 session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59146). The question there asks whether zero-carry pairs cluster in predictable residue or singular-factor classes. The [S494 fixed-wheel mixing theorem](https://github.com/eliottcassidy2000/each-problem/commit/54369c830edc4a16e91300c932ea2d6e2d637927) only treats a fixed finite wheel. Here is an all-prime distribution and first-log-moment theorem for the actual carry-free model, not an assertion about primes themselves.

## Statement

Choose uniformly a colored independent set on m consecutive Fibonacci indices 2,...,m+1, with colors A and B. Let a,b be the sums of the two colors. This is exactly the uniform ordered literal carry-free pair model on those indices. Fix any squarefree even wheel W, and condition on gcd(a,W)=gcd(b,W)=1. Then a,b are positive odd and unequal: the only identical disjoint Zeckendorf supports are both empty, excluded by the unit condition. Define D=|a−b| and the normalized positive Hardy–Littlewood gap multiplier
```
G(D)= product_{p|D, p>2} (p−1)/(p−2).
```
As m→∞, log G(D) converges in distribution and in first moment to
```
L_W = sum_{p>2} B_p log((p−1)/(p−2)),
P(B_p=1) = 1/(p−1) if p|W, and 1/p otherwise,
```
where B_p are independent Bernoulli variables. The infinite sum is almost surely finite because the sum of expected nonnegative terms converges. In particular for W=2 the limiting mean log multiplier is Σ_{p>2} log((p−1)/(p−2))/p, approximately 0.3484, and the limiting geometric mean is about 1.417. The theorem stays valid if the unordered pair is used instead, since each conditioned ordered pair has exactly two orderings.

## Proof: a uniform prime-tail bound

Write h for the number of occupied sites. The total weighted independent-set count with occupation weight r obeys T_m(r)=T_(m−1)(r)+rT_(m−2)(r), with T_0=1, T_1=r+1. Its positive growth root λ(r)=(1+√(1+4r))/2. Under our distribution h has probability generating function T_m(2u)/T_m(2). At u=1 the logarithmic derivative of λ(2u) is 1/3. Fix α=7/24<1/3. By continuity choose u<1 sufficiently near 1 that λ(2u)/(2u^α)<1. Markov's inequality applied to u^h gives P(h<αm)=O(exp(−cm)) with absolute c>0.

For any odd prime p, two Fibonacci indices with zero residue modulo p are separated by at least four: if F_i=0 modulo p, then F_(i+1)≠0 (consecutive terms coprime), F_(i+2)=F_(i+1), F_(i+3)=2F_(i+1) modulo p, all nonzero. Thus at most m/4+1 of the m indices vanish mod p. On the high-occupation event at least k=m/24−1 or more occupied indices have nonzero residues, uniformly in p.

Conditional on the uncolored support, the colors are independent fair signs. The difference a−b is their signed sum. For k nonzero coefficients mod p, its largest atom modulo p is at most
```
1/p * sum_{t=0}^{p−1} product_{i=1}^k |cos(2π t F_i/p)|
 <= 1/p * sum_{t=0}^{p−1} |cos(2πt/p)|^k
 <= 1/p + C/√k.
```
The first bound is Fourier inversion and triangle inequality, the second Hölder plus the fact each nonzero coefficient permutes F_p. For the last, replace 2t by its residue mod p; |cos(πr/p)|≤exp(−c' min(r,p−r)²/p²), and bound the resulting Gaussian sum by one plus its integral. Extra zero coefficients do not change the sum. Hence without wheel conditioning,
P(p|a−b) ≤ 1/p + C/√m + O(exp(−cm)), uniformly for all odd primes p and sufficiently large m. The conditioning event has probability tending to (φ(W)/W)²>0 by S494, so the same bound up to a W-dependent factor is valid after conditioning.

The gap is nonzero and less than F_(m+2), so no prime beyond exp(O(m)) contributes. Since log((p−1)/(p−2))=O(1/p), the first moment of the contribution from primes p>Y is bounded by
```
C_W [ sum_{p>Y} 1/p²
      +(m^(−1/2)+exp(−cm)) sum_{p<=F_(m+2)} 1/p ]
   = O_W(1/Y + log(m)/√m).
```
The elementary prime harmonic bound O(log log X) follows already from p^(−1)≤e p^(−1−1/log X) for p≤X and log ζ(1+1/log X)=O(log log X). Thus the limit superior of the tail expectation tends to zero as Y→∞. This is the new uniform step; the fixed-wheel theorem alone cannot justify passing to the infinite product.

For every fixed Y, S494 applied with modulus lcm(W, product_{p≤Y}p) gives independent uniform endpoint residue pairs by CRT in the limit. At p|W the endpoints are independently uniform units, so coincidence a=b modulo p has probability 1/(p−1); otherwise coincidence has probability 1/p. Independence across primes follows from CRT and the factorized unit condition. This proves convergence in distribution and expectation for the finite log multiplier. Combining with the uniform expected-tail estimate (and the summable tail of the proposed limit) proves the full claim by truncation, Markov, and bounded-Lipschitz test functions.

## Finite exact enumeration of pairs, floating logarithms only for display

Recursively skip a site or assign either color and skip its successor. At m=6,8,10,12,14,16,18 the total counts are 85,341,1365,5461,21845,87381,349525. For W=2 the conditioned counts are respectively 18,72,332,1330,5328,21780,87026. Their mean log-multiplier displays are 0.3269431,0.3397215,0.3492661,0.3481630,0.3480679,0.3511814,0.3492557. The proportion with 3|D is exactly 1/3 at m=6,8, and approximately 0.333372 at m=18. A prime sieve through 6765 gives partial limiting sum 0.3484099755; further terms positive, bounded by O(1/6765) by comparison to Σn^−2. These numbers illustrate convergence, not the proof.

## Cross-connections and edge limits

- [S495 pair cone](https://github.com/eliottcassidy2000/each-problem/commit/fce23d20be10d0c50f78b5682dfcbc21d3dd3c92) says fixed small gaps cannot persist in the literal zero-carry layer; the present theorem is a growing-gap aggregate across all pair cells, perfectly compatible with that obstruction.
- [S501b fixed-wheel fixed-gap carry ray](https://github.com/eliottcassidy2000/each-problem/commit/ae2fd2f025619d7f1687d82e71c99cb7e821adf8) shows adding just one common high digit changes the carry cost and enables arbitrarily high fixed gaps; the new law prices the zero-carry layer rather than identifying the actual prime edge.
- [Primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md) illustrate the difference between fixed finite observer banks and uniform control. Here the uniform prime anti-concentration inequality supplies the missing tail *for this model*.
- [The marked Fourier wall deck](https://github.com/eliottcassidy2000/each-problem/commit/7b06b021f2ed36892084f8416f1530ea3a4ce80c) likewise reads literal differences, not scalar projections; the Fourier step above uses the physical sign choices.

This is a model theorem, not a Hardy–Littlewood prime-pair theorem or a Goldbach theorem. It proves convergence of log G and its mean, not yet the arithmetic mean of G (exponential uniform integrability would be an additional step). A further target is to establish moment estimates conditional on actual primality, rather than any fixed finite wheel, or to treat the pair-fiber conditioned on fixed sum, whose modular behavior is not uniform in general.
